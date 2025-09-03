document.addEventListener("DOMContentLoaded", ()=>{
    const API_URL ="http://localhost:3000/api/books"; /**va la direccion url del backend */
    const BASE_URL="http//localhost:3000";

    //seleccionar los elementos del DOM (de la página) 

    //cada componente tiene un id, se usan para modificarlos
    const form= document.getElementById("book-form");
    const tableBody= document.getElementById("books-table-body");
    const bookIdinput= document.getElementById("book-id");
    const submitButton= document.getElementById("submit-button");
    const cancelButton= document.getElementById("cancel-button");

    const fetchbooks= async ()=>{
        try{
            const response = await fetch(API_URL);
            const result = await response.json();
            //limpiar tabla
            tableBody.innerHTML="";
            if(!result.data 
                ||!Array.isArray(result.data)
            ||result.data.lenght===0){
                //actualizar columnas
                tableBody.innerHTML='<tr><td>no hay libros registrados</td></tr>'
                return;
            }

            result.data.array.array.forEach((book) => {
                const row=`
                <tr>
                <td>${book.id}</td>
                <td>${book.code}</td>
                <td>${book.tittle}</td>
                <td>${book.author}</td>
                <td>${book.price}</td>
                <td>${book.format}</td>
                <td>${book.rating}</td>
                <td class="action-buttons">
                    <button class="edit-btn data-id="${book.id}">Editar</button>
                    <button class="delete-btn data-id="${book.id}">Eliminar</button>
                </td>
                </tr>`;

                tableBody.insertAdjacentHTML("beforeend",row);
            });
        }catch(error){
            console.error("Error al obtener los libros.",error);
        }
    };

    const resetForm =()=>{
        form.reset();
        bookIdinput.value="";
        submitButton.textContent="Agregar libro.";
        cancelButton.style.display="none";
    };

    //crear y actualizar un libro
    form.addEventListener("submit",async(e)=>{
        e.preventDefault();
        //vamos a utilizar formdata para poder enviar dtos del formulario
        const formData=new formData();
        formData.append("code",document.getElementById("code").value);
        formData.append("tittle",document.getElementById("tittle").value);
        formData.append("author",document.getElementById("author").value);
        formData.append("price",document.getElementById("price").value);
        formData.append("format",document.getElementById("format").value);
        formData.append("rating",document.getElementById("rating").value);
        formData.append("description",document.getElementById("description").value || null);


        const bookId = bookIdinput.value;
        const method = bookId?"PUT":"POST";
        const url= bookId? `${API_URL}/$/{bookID}`:API_URL;

        try{
            const response = await fetch(url,{
                method: method,
                body: formData
            });
            const result = await response.json();
            alert(result.message);
            if(result.status){
                resetForm();
                fetchbooks();
            }

        }catch(error){
            console.log("Error al guardar libro.",error)
        }

    });

});

