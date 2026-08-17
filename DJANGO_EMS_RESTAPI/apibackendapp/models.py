from django.db import models
from django.contrib.auth.models import User #the built in django User cls
# from django.db.models.signals import post_save #can check any model have save fun can tap and do our things
# from django.dispatch import receiver
# from rest_framework.authtoken.models import Token
# from django.conf import settings

#to automatically generate token even if the user is created via admin interface
#when we receive the post_save (after save) signal of USER model, then we can generate token for that user
# @receiver(post_save,sender=settings.AUTH_USER_MODEL)
# def create_auth_token(sender,instance=None,created=False,**kwargs):
#     if created:
#         Token.objects.create(user=instance)

# Create your models here.
# create model for dep by inheriting models cls inside models module
class Department(models.Model):
    #AutoField cls is used to create an auto incrementing field
    #pass primary_key=True to the AutoField class's constructor
    DepartmentId = models.AutoField(primary_key=True)
    DepartmentName = models.CharField(max_length=150) #str/char field
    #to list the department name instead of the object_name
    #this will return the department name when u try to print the object
    def __str__(self):
        return self.DepartmentName

#create a model for Employee
class Employee(models.Model):
    EmployeeId = models.AutoField(primary_key=True)
    EmployeeName = models.CharField(max_length=150)
    Designation = models.CharField(max_length=150)
    DateOfJoining = models.DateField()
    DepartmentId = models.ForeignKey(Department,on_delete=models.CASCADE)
    #here DepartmentId is the eg of direct relation since the refered model contains the relationship field DepartmentId
    #on_delete=models.CASCADE ,if a dep is deleted thn all the emps under that dep will be automatically deleted
    Contact=models.CharField(max_length=150)
    IsActive=models.BooleanField(default=True)

    def __str__(self):
        return self.EmployeeName
    
#create model to store more user details
#demonstrate one-to-one relation of userdetails with user
class UserDetails(models.Model):
    #an one to one field mapping the User model built in to django
    #we r not storing a single field here its the users cmplete instance
    #refering via a reverse relationship with the User model
    #related_name gives a name for the reverse relationship (just like alias name)

    #user is a obj
    user = models.OneToOneField(User,on_delete=models.CASCADE,related_name='user_details')
    #in reverse relationship , the model willnot be having the relation field in the referd class 'User' 
    #using 'user_details' related name which is the accessor that can be used to navigate back to User Object
    #if user_details is not provided , then django will automatically assign a related name to access back the User Object

    PhoneNo = models.CharField(max_length=25)
    email = models.EmailField()
    
    def __str__(self):
        return self.user.username

# to demonstrate many-many relationship
#one emp can have multiple projects.multiple emp can be assigned to one project
class Project(models.Model):
    #for a many to many field relationship model, we canot explicitly define an id field .Django will be refering to the default id field it will be creating
    name = models.CharField(max_length=200,unique=True)
    #define a many to many (becoz many empid will be there)
    #adding a related_name for the reverse access to work
    #related name will be later refered in the serializer
    employees = models.ManyToManyField(Employee,related_name='projects') #project_employees table is created automatically due to many to many relationship mentioned here

    def __str__(self):
        return self.name


