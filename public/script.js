// script.js
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const statusDiv = document.getElementById('status');
const fileList = document.getElementById('fileList');

async function uploadFile() {
    const file = fileInput.files[0];
    if (!file) {
        alert('Choisis un fichier .pptx à uploader !');
        return;
    }

    const formData = new FormData();
    formData.append('file', file);

    statusDiv.textContent = '⏳ Upload en cours...';

    try {
        const response = await fetch('http://localhost:3000/upload', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        statusDiv.textContent = result.message;

        addPresentation(result.filePath, file.name);

    } catch (error) {
        console.error(error);
        statusDiv.textContent = '❌ Erreur lors de l’upload.';
    }
}

// Fonction pour afficher une présentation avec lecteur intégré
function addPresentation(filePath, fileName) {
    const listItem = document.createElement('li');
    listItem.classList.add("bg-white", "rounded", "shadow", "p-4", "mb-4");

    const fileUrl = `http://localhost:3000${filePath}`;
    const viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;

    listItem.innerHTML = `
        <h4 class="font-semibold text-lg mb-2 text-blue-600">${fileName}</h4>
        <iframe src="${viewerUrl}" width="100%" height="400" frameborder="0"></iframe>
    `;

    fileList.appendChild(listItem);
}

uploadBtn.addEventListener('click', uploadFile);
