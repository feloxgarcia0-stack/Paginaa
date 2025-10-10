document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const htmlCode = document.getElementById('html-code');
    const cssCode = document.getElementById('css-code');
    const jsCode = document.getElementById('js-code');
    
    const previewButton = document.getElementById('preview-button');
    const closePreviewButton = document.getElementById('close-preview-button');
    const previewOverlay = document.getElementById('preview-overlay');
    const previewFrame = document.getElementById('preview-frame');

    const editorTabs = document.querySelector('.editor-tabs');
    const codeAreas = document.querySelectorAll('.code-area');
    const tabButtons = document.querySelectorAll('.tab-button');

    // --- Lógica para cambiar entre pestañas (HTML, CSS, JS) ---
    editorTabs.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const targetEditorId = e.target.dataset.editor;

            // Actualizar el botón activo
            tabButtons.forEach(button => button.classList.remove('active'));
            e.target.classList.add('active');

            // Actualizar el área de código activa
            codeAreas.forEach(area => {
                if (area.id === targetEditorId) {
                    area.classList.add('active');
                } else {
                    area.classList.remove('active');
                }
            });
        }
    });

    // --- Lógica para la Previsualización ---

    // Función que actualiza el contenido del iframe
    function updatePreview() {
        const fullHtml = `
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <style>${cssCode.value}</style>
            </head>
            <body>
                ${htmlCode.value}
                <script>${jsCode.value}<\/script>
            </body>
            </html>
        `;
        // Usar srcdoc es más seguro y eficiente que document.write
        previewFrame.srcdoc = fullHtml;
    }

    // Mostrar la previsualización al hacer clic en el botón
    previewButton.addEventListener('click', () => {
        updatePreview();
        previewOverlay.classList.remove('hidden');
    });

    // Ocultar la previsualización al hacer clic en la 'X'
    closePreviewButton.addEventListener('click', () => {
        previewOverlay.classList.add('hidden');
    });
});
