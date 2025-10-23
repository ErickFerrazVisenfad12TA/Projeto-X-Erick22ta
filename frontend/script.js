const button = document.querySelector("button")
button.addEventListener("click", receiveData)

async function receiveData() {
   const persons = await fetch("http://localhost:3333").then(response => response.json())

   persons.map(person => {
        document.querySelector("main").innerHTML += `
           <section>
                 <h2>nome: ${person.name}</h2>
                 <p>E-mail: ${person.email}</p>
                 <p>Idade: ${person.age}</p>
                 <p>Apelido ${person.nickname}:</p>
           </section> 
        `
   })
} 