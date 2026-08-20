function Spinner() {
    return (
        <>
            <button class="btn btn-warning" type="button" disabled>
                <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                <span role="status">Loading...</span>
            </button>
        </>
    )
}

export default Spinner;