


async function MostraraRubros()
{

    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });

    try {
        const res = await fetch(`${linkApi}/rubro`, {
                method: "GET",
                headers: authHeaders(),

            });
     
        if(!res.ok)
        {
             Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los rubros",
             });
             return;
        }

     const rubros = await res.json();

     $("#modalRubro").modal("hide");
     
     const tbodyRubro = document.getElementById("tbodyRubro");
     tbodyRubro.innerHTML = ""

     if(rubros.length === 0)
     {
        tbodyRubro.innerHTML = "No existen rubros"
        return;
     }

     rubros.forEach(rubro => {
        const tr = document.createElement("tr");
        tr.classList.add("align-middle");

        tr.innerHTML = `
                <td>${rubro.nombre}</td>
                <td>
                    <button class="btn btn-primary" onclick="AbrirModalEditar(${rubro.rubroId})">Editar</button>   
                </td>
                <td>
                    <button class="btn btn-primary" onclick="DeshabilitarRubro(${rubro.rubroId})">Deshabilitar</button>
                </td>

        `;

        tbodyRubro.appendChild(tr);
     });
   
    } catch (error) {
        console.error(error);
    }
}


function CargarEditarRubro() {
    
let id = document.getElementById("rubroId").value;
console.log(id)

if(id == 0)
{
    CrearRubro();
} else 
{
    EditarRubro(id);
}
}

async function CrearRubro()
{

    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });

    document.getElementById("errorNombreRubro").innerHTML = "";
    
    const nombre = document.getElementById("nombreRubro").value.trim();

    var campovacio = true;

    if(!nombre)
    {
        document.getElementById("errorNombreRubro").innerHTML = "Falta el nombre del rubro";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }

    const rubro = {
        Nombre: nombre,
    }

    const result = await Swal.fire({
                   title: "¿Desea crear el rubro?",
                   showCancelButton: true,
                   confirmButtonText: "CREAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {
        const respuesta = await fetch(`${linkApi}/rubro`, {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify(rubro),
        });

        if(!respuesta.ok)
        {
             const dataError = await respuesta.json();
             Swal.fire({
             icon: "error",
             title: "Oops...",
             text: dataError.text || "Error al crear los rubros",
             });

             return; // corta acá, no sigue a MostraraRubros()
             
        }

        await Swal.fire("!Rubro creado!", "", "success")

        MostraraRubros();


    } catch (error) {
        Swal.fire("Error", "No se pudo crear el rubro", "error");
    }
}

async function EditarRubro(id)
{

    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    document.getElementById("errorNombreRubro").innerHTML = "";

    var rubroId = document.getElementById("rubroId").value;
    var nombre = document.getElementById("nombreRubro").value.trim();

    var campovacio = true;

    if(!nombre)
    {
        document.getElementById("errorNombreRubro").innerHTML = "Tiene que poner un nombre";
        campovacio = false;
    }

    if(campovacio == false)
    {
        return;
    }

    const rubro = 
    {
        RubroId: rubroId,
        Nombre: nombre,
    }

    const result = await Swal.fire({
                   title: "¿Desea editar el rubro?",
                   showCancelButton: true,
                   confirmButtonText: "EDITAR",
    });

    if(!result.isConfirmed)
    {
        return;
    }

    try {


        const respuesta = await fetch(`${linkApi}/rubro/${id}`,{
            method: "PUT",
            headers: authHeaders(),
            body: JSON.stringify(rubro),
        });

        if(!respuesta.ok)
        {
            const dataError = await respuesta.json();
             Swal.fire({
             icon: "error",
             title: "Oops...",
             text: dataError.text || "Error al editar el rubro",
             });

             return; // corta acá, no sigue a MostraraRubros()
        }

        await Swal.fire("!Rubro Editado!", "", "success")

        MostraraRubros()


    } catch (error) {
        Swal.fire("Error", "No se pudo editar", "error");
    }
    


    
    
}

async function AbrirModalEditar(id)
{

    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    $("#modalRubro").modal("show");

    try {
        const respuesta = await fetch(`${linkApi}/rubro/${id}`, 
        {
            method: "GET",
            headers: authHeaders(),
        });

        if(!respuesta.ok)
        {
             const dataError = await respuesta.json();
             Swal.fire({
             icon: "error",
             title: "Oops...",
             text: dataError.text || "Error al traer los rubros",
             });

             return; // corta acá, no sigue a MostraraRubros()
        }

        const rubro = await respuesta.json();

        document.getElementById("rubroId").value = rubro.rubroId;
        document.getElementById("nombreRubro").value= rubro.nombre;


    } catch (error) {
        Swal.fire("Error", "No se pudo mostrar la localidad", "error");
    }
}

function LimpiarModal ()
{
    document.getElementById("rubroId").value = 0;
    document.getElementById("nombreRubro").value = "";
}



/* ADdevenlistenen */

//Limpiar modal
document.getElementById("modalRubro").addEventListener("hidden.bs.modal", function () {
    LimpiarModal();
});

//Hacer todos los imput en mayuscula
document.querySelectorAll(".mayuscula").forEach(input => {
    input.addEventListener("input", function () {
        this.value = this.value.toUpperCase();
    });
});





MostraraRubros();