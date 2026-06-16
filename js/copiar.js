    function copiarEndereco() {
    const endereco = document.getElementById("endereco").innerText;
    const copiadoMsg = document.getElementById("copiado");

    navigator.clipboard.writeText(endereco).then(() => {
        copiadoMsg.style.display = "inline";
        setTimeout(() => {
            copiadoMsg.style.display = "none";
        }, 2000);
    }).catch(err => {
        alert("Erro ao copiar: " + err);
    });
    }
    