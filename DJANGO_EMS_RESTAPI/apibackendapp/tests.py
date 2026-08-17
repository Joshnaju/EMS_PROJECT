from rest_framework.test import APITestCase,APIClient
from .models import Employee,Department,Project
from datetime import date
from django.urls import reverse
from .serializers import EmployeeSerializer
from rest_framework import status

# create dummy user,department for testing ,its saved in our ram
#create the cls for testing the EmployeeViewSet CRUD operations
# using the setUp() fn define the dummy dta for testing
#cls name is viewset name + test // EmployeeViewSet+Test
class EmployeeViewSetTest(APITestCase):
    #define the setup fn to setup the data for testing
    def setUp(self):
        #create a sample dept object
        self.department =Department.objects.create(DepartmentName="HR")
        #create some sample projects
        self.project1 = Project.objects.create(name="CMS")
        self.project2 = Project.objects.create(name="E-Commerce")
        #create a sample emp object with the details
        self.employee = Employee.objects.create(
                EmployeeName = "Jackie Chan",
                Designation = "Karate Master",
                DateOfJoining = date(2026,7,16),
                DepartmentId = self.department,
                Contact= "123456",
                IsActive=True
        ) 

        #assign projects to employees
        self.employee.projects.set([self.project1,self.project2]) #projects is the related_name
        #assign the client property to APIClient cls obj
        self.client = APIClient()

    #TEST CASE 1: Testing the list of all employees
    #actual endpoint url was api/employees, but django test willnot using it
    #django test framework will automatically create its own endpoints urls for testing
    #eg: employee-list to list all employees,employee-details for details
    def test_employee_list(self): # employee is from the employee obj in line no 21,list is the fntionality//same to follow that format
        # step1:define the url and get the actual response
        url = reverse('employee-list') #reverse map the url for emp listing
        response = self.client.get(url)
        
        #step2: create object for the employee model and employee serializer
        #this will contain the dummy data that we created
        employees = Employee.objects.all()
        serializer =EmployeeSerializer(employees,many=True)

        # step3:check for the status and the data
        #compare the response from step1 with step2
        self.assertEqual(response.status_code,status.HTTP_200_OK)
        self.assertEqual(response.data,serializer.data)

    #TEST CASE 2: Testing the employee details
    def test_employee_details(self): 
        url = reverse('employee-detail',args=[self.employee.EmployeeId]) 
        response = self.client.get(url)
        
        serializer =EmployeeSerializer(self.employee)

        self.assertEqual(response.status_code,status.HTTP_200_OK)
        self.assertEqual(response.data,serializer.data)

    #TEST CASE 3: Testing delete employee
    def test_employee_delete(self): 
        url = reverse('employee-detail',args=[self.employee.EmployeeId])  #same url for delete too
        response = self.client.delete(url) #sending delete request
        
        self.assertEqual(response.status_code,status.HTTP_204_NO_CONTENT)
        self.assertEqual(Employee.objects.count(),0)

    #TEST CASE 4: Testing employee creation
    def test_employee_create(self):
        #json body for posting data
        data = {
            "EmployeeName": "John Doe",
            "Designation": "Software Engineer",
            "DateOfJoining": "2026-07-16",
            "DepartmentId": self.department.DepartmentId,   # Foreign key ID
            "Contact": "9876543210",
            "IsActive": True,
        }

        url = reverse('employee-list')
        response = self.client.post(url,data,format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Employee.objects.count(), 2)  # 1 from setUp + 1 created
        self.assertEqual(Employee.objects.get(EmployeeName="John Doe").Designation, "Software Engineer")