let api = "https://6b2b818b834721165eb53b93.mockapi.io/api/v1/heroes"
const name = document.getElementById("name")
const form = document.getElementById("form")
const intelegent = document.getElementById("kuchi")
const type = document.getElementById("active")
const img = document.getElementById("image")
const speed = document.getElementById("speed")
let result = document.getElementById("result")
form.addEventListener("submit", async function (params) {
    params.preventDefault()
   const newData={
      image: img.value,
      name: name.value,
      intelligence: intelegent.value,
      type: type.value,
      speed: speed.value
   }
   try {
    await fetch(api,{
          method: "POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify(newData)
    })
    form.reset()
    getUsers()
   } catch (error) {
    console.log(error);
   }
})

async function getUsers() {
    try {
        const response = await fetch(api)
        const data = await response.json()
        result.innerHTML = data.map((user) => `
            <div class ="card">
                <img src="${user.image}" width="200">
                <h2>Name: ${user.name}</h2>
                <p>Intelligence: ${user.intelligence}</p>
                <small class="small">Speed: ${user.speed}</small> <br>
                <small class="small">Type: ${user.type}</small> <br>
                <button onclick="updateUser('${user.id}', '${user.name}', '${user.image}', '${user.speed}', '${user.type}', '${user.intelligence}')" class="edit">Edit (PUT)</button>
                <button onclick="deleteUser('${user.id}')" class="delete">Delete</button>
            </div>
        `).join("")
    } catch (error) {
        console.log(error)
    }
}

     async function updateUser(id,currentname, currentimage, currentspeed, currenttype, currentintelegent) {
            const newname = prompt("yangi ism", currentname)
            const newImage = prompt("yangi rasm linki", currentimage)
            const newspeed= prompt("yangi speed", currentspeed)
            const newtype = prompt("yangi type", currenttype)
            const newIntelegent = prompt("yangi intelegent", currentintelegent)
           if (!newname || !newImage || !newspeed || !newIntelegent || !newtype) return
            const updateData = {
                image: newImage,
                name: newname,
                intelligence: newIntelegent,
                type: newtype,
                speed: newspeed
            }
            try {
            await fetch(`${api}/${id}`, {
                method: "PUT",
                headers: { "Content-type": "application/json"},
                body: JSON.stringify(updateData)
            })
            getUsers()
            } catch (error) {
                console.log(error);
            }}
    async function deleteUser(id) {
     try {
    await fetch(`${api}/${id}`,{
     method: "DELETE"
      })
     getUsers()
      } catch (error) {
       console.log(error);
            }
         }
         getUsers()