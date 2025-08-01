const progress = document.getElementById('progress');
const form = document.getElementById('form');
const fileInput = document.getElementById('file');
const fileName = document.getElementById('file-name');

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    fileName.textContent = file ? file.name : 'Имя файла...';
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://students.netoservices.ru/nestjs-backend/upload');

    xhr.upload.onprogress = function(event) {
        if(event.lengthComputable) {
            const percentComplete = (event.loaded / event.total);
            progress.value = percentComplete;
        }
    };

    xhr.onloadend = function() {
        if (xhr.status === 200) {
            console.log("Успех");
            progress.value = 1.0;
        } else {
            console.log("Ошибка " + this.status);
            progress.value = 0.0;
        }
    };

    xhr.send(new FormData(form));
});



