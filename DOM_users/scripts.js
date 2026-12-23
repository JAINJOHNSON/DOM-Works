
var users=[
    {id:100,name:"vipin",title:"ui",loaction:"tcr",salary:567890},
    {id:100,name:"jipin",title:"ui/ux",loaction:"tcr",salary:567890},
    {id:100,name:"cipin",title:"backend",loaction:"tcr",salary:567890},
    {id:100,name:"dipin",title:"devops",loaction:"tcr",salary:567890},
    {id:100,name:"vijay",title:"devops",loaction:"tcr",salary:567890},
    {id:100,name:"shyam",title:"ai",loaction:"tcr",salary:567890},
    {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
] //api call



function fill_people(){
    html_data = ``

    for ( let u of users){
        html_data+= `
            <div class="col-4">
                <!-- card starts  -->
                <div class="card h-100 rounded-4 bg-primary border-black" style="width: 18rem;">
                    <ul class="list-group list-group-flush">
                        <li class="list-group-item">${u.name}</li>
                        <li class="list-group-item">${u.title}</li>
                        <li class="list-group-item">${u.loaction}</li>
                    </ul>
                    <div class="card-footer">
                        Card footer
                    </div>
                </div>
                <!-- card ends  -->

            </div>

        `
    }
    document.querySelector("#user_root").innerHTML = html_data
}

fill_people()