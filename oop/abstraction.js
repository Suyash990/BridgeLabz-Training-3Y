class Student{
    #studentID;
    #getDetails()
    {
        console.log(this.#studentID);
    }
    commonMethod(){
        this.#getDetails();
    }
}