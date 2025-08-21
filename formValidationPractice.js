class FormValidation {
  static formSubmit() {
      let form=document.getElementById("f");
    form.addEventListener("submit", function(e){
        e.preventDefault();
        
        let name=form.name.value;
        let email=form.email.value;
        let age=form.age.value;
        let city=form.city.value;
        let gender=form.gender.value;
        let comment=form.comment.value;
        let subjects=form.subjects;
        let selectedSubjects="";
        

        subjects.forEach(sub => {
            if (sub.checked) {
                selectedSubjects+=sub.value;
            }
        });


        let w=open("","_blank", "width=500,height=400");
        w.document.write(`<h4>Name: ${name}</h4>`);
        w.document.write(`<h4>Email: ${email}</h4>`);
        w.document.write(`<h4>Date of Birth: ${age}</h4>`);
        w.document.write(`<h4>City: ${city}</h4>`);
        w.document.write(`<h4>Gender: ${gender}</h4>`);
        w.document.write(`<h4>Subjects: ${selectedSubjects}</h4>`);
        w.document.write(`<h4>Comment: ${comment}</h4>`);
        w.document.write(`<button onclick="self.close()">Close</button>`);
        w.document.write(`<button onclick="print()">Print</button>`);

    });
  }
    static nameValidation(){
      let name=document.getElementById("name").value;
      let pattern=/^[a-zA-Z ]{3,15}$/;
      let nameTest= pattern.test(name);
      if (nameTest) {
        document.getElementById("name").style.border="3px solid green";
      } else {
        document.getElementsByClassName("namevalidation")[0].style.display="block"
      }
    }
    static emailValidation(){
      let email=document.getElementById("email");
      email.addEventListener("blur", function() {
      let emailPattern=/^[a-zA-Z0-9]{3,}[@][a-z]{3,}[.][a-z]{2,}$/;
      
      if (emailPattern.test(this.value)) {
        document.getElementById("email").style.border="3px solid green";
      } else {
        document.getElementsByClassName("emailvalidation")[0].style.display="block"
      }
      });
     
    }

    static genderValidation(){
      let gender=document.querySelectorAll(".radio-btn .gender-option");
      let error =document.getElementById("error");
      
      let selected = false;
      gender.forEach(input=>{
        if (input.checked) {
          selected=true;
        } 
      });
      if (!selected) {
        error.textContent="Please select your Gender";
      }else{
         error.textContent="";  
      }
    }

}







