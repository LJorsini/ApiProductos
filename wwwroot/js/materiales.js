
async function TraerRubros()
{

     const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });

    try {
        const respuesta = await fetch(`${linkApi}/rubro`, {
            method: "GET",
            headers: authHeaders(),
        });

        if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los rubros",
             });
             return;
        }

        const rubros = await respuesta.json();

        /* console.log(rubros) */

        const selectRubros = document.getElementById("selectRubro");
        selectRubros.innerHTML = "";

        let opciones = `<option value="" >-- Seleccione el rubro --</option>`

        rubros.forEach(rubro => {
             opciones += `<option value="${rubro.rubroId}">${rubro.nombre}</option>`
        });

        selectRubros.innerHTML = opciones;

       
    } catch (error) {
        console.error(error);
    }
}


async function TraerMateriales()
{

     const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    try {
        const respuesta = await fetch(`${linkApi}/materiales`, {
            method: "GET",
            headers: authHeaders(),

        });

        if(!respuesta.ok)
        {
             Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los materiales",
             });
             return;
        };

        const materiales = await respuesta.json();
        console.log(materiales);
        

        $("#modalMateriales").modal("hide");

        const tbodyMateriales = document.getElementById("tbodyMateriales");
        tbodyMateriales.innerHTML = "";

        if(materiales.length === 0)
        {
            tbodyMateriales.innerHTML = "No existen materiales"
            return;
        }

        materiales.forEach(material => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${material.descripcion}</td>
                <td>${material.nombreRubro}</td>
                <td>$${material.precioCosto}</td>
                <td>
                    <button class="btn btn-primary" onclick="AbrirModalEditar(${material.materialId})">Editar</button>   
                </td>
                <td>
                    <button class="btn btn-primary" onclick="EliminarMaterial(${material.materialId})">ELIMINAR</button>
                </td>
            `
            tbodyMateriales.appendChild(tr);
        });

        
     
    } catch (error) {
        console.error(error);
    }
}

/* function CargarEditarMateriales() {


    
let id = document.getElementById("materialId").value;
console.log(id)

if(id == 0)
{
    CargarMaterial();
} else 
{
    EditarMaterial(id);
}
} */
function CargarEditarMateriales() 
{
   
    let id = document.getElementById("materialId").value;
    console.log(id)

    if(id == 0)
    {
        CargarMaterial();
    } else 
{
    EditarMaterial(id);
    }
}


async function CargarMaterial()
{
    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    
    document.getElementById("errorDescripcion").innerHTML = "";
    document.getElementById("errorPrecioCosto").innerHTML = "";
    document.getElementById("errorRubro").innerHTML = "";

    /* const rubroId = document.getElementById("materialId").value, */
    const descripcion = document.getElementById("descripcion").value.trim();
    const rubroId = document.getElementById("selectRubro").value;
    const precioCosto = document.getElementById("precioCosto").value;
    
    let campovacio = true;

    if(!descripcion)
    {
        document.getElementById("errorDescripcion").innerHTML = "Falta la descripcion";
        campovacio = false
    }

    if(!rubroId)
    {
        document.getElementById("errorRubro").innerHTML = "FaIngrese el rubro";
        campovacio = false
    }

    if(!precioCosto)
    {
        document.getElementById("errorPrecioCosto").innerHTML = "Ingrese el costo";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }

    const material = {
        Descripcion: descripcion,
        RubroId: rubroId,
        PrecioCosto: precioCosto,

    };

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
        const respuesta = await fetch(`${linkApi}/materiales`, {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify(material),
        });

        if (!respuesta.ok) {
        const dataError = await respuesta.json();
        console.log(dataError);
        Swal.fire({
        icon: "error",
        title: "Oops...",
        text: dataError.mensaje || "Error al cargar el material",
        });
            return;
        }

        await Swal.fire("!Material Creado!", "", "success")

        TraerMateriales();

    } catch (error) {
        console.error(error);
    Swal.fire("Error", "No se pudo crear el material", "error");
    }

    console.log(material)


    
}

async function AbrirModalEditar(id)
{

     const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    $("#modalMateriales").modal("show");

    try {
        const respuesta = await fetch(`${linkApi}/materiales/${id}`, {
            method: "GET",
            headers: authHeaders(),
        });

        if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los rubros",
             });
             return;
        }

        const material = await respuesta.json();
        console.log(material)

        document.getElementById("materialId").value = material.materialId;
        document.getElementById("descripcion").value = material.descripcion;
        document.getElementById("precioCosto").value = material.precioCosto;
        document.getElementById("selectRubro").value = material.rubroId;


    } catch (error) {
        Swal.fire("Error", "No se pudo crear el material", "error");
    }

    
}

async function EditarMaterial() {

     const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    
    document.getElementById("errorDescripcion").innerHTML = "";
    document.getElementById("errorPrecioCosto").innerHTML = "";
    document.getElementById("errorRubro").innerHTML = "";

    const materialId = document.getElementById("materialId").value;
    const descripcion = document.getElementById("descripcion").value.trim();
    const rubroId = document.getElementById("selectRubro").value;
    const precioCosto = document.getElementById("precioCosto").value;

    let campovacio = true;

    if(!descripcion)
    {
        document.getElementById("errorDescripcion").innerHTML = "Falta la descripcion";
        campovacio = false
    }

    if(!rubroId)
    {
        document.getElementById("errorRubro").innerHTML = "FaIngrese el rubro";
        campovacio = false
    }

    if(!precioCosto)
    {
        document.getElementById("errorPrecioCosto").innerHTML = "Ingrese el costo";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }

    const material = {
        MaterialId: materialId,
        Descripcion: descripcion,
        RubroId: rubroId,
        PrecioCosto: precioCosto,

    };

    const result = await Swal.fire({
                   title: "¿Desea editar el material?",
                   showCancelButton: true,
                   confirmButtonText: "CREAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }
    try {
        const respuesta = await fetch(`${linkApi}/materiales/${materialId}`, {
            method: "PUT",
            headers: authHeaders(),
            body: JSON.stringify(material),
        });

        if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al editar el material",
             });
             return;
        };

        await Swal.fire("!Material Editado!", "", "success")

        TraerMateriales();


    } catch (error) {
        Swal.fire("Error", "No se pudo crear el material", "error");
    }

}

async function EliminarMaterial(materialId)
{

    
    const result = await Swal.fire({
                   title: "¿Desea eliminar el material?",
                   showCancelButton: true,
                   confirmButtonText: "ELIMINAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {
        const respuesta = await fetch(`${linkApi}/materiales/${materialId}`, {
            method: "DELETE",
            headers: {"Content-Type": "application/json",},
        });

        if(!respuesta.ok)
        {
            const mensaje = await respuesta.text(); 
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: mensaje || "Error al eliminar el material",
             });
             return;
        };

        TraerMateriales();

        
    } catch (error) {
        Swal.fire("Error", "No se pudo eliminar el material", "error");
    }
}


function LimpiarModal ()
{
    document.getElementById("materialId").value = 0;
    document.getElementById("descripcion").value = "";
    document.getElementById("precioCosto").value = 0;
    document.getElementById("selectRubro").value = "";
    
}
//Limpiar modal
document.getElementById("modalMateriales").addEventListener("hidden.bs.modal", function () {
    LimpiarModal();
});

//Hacer todos los imput en mayuscula
document.querySelectorAll(".mayuscula").forEach(input => {
    input.addEventListener("input", function () {
        this.value = this.value.toUpperCase();
    });
});

TraerRubros();
TraerMateriales();