document.addEventListener('DOMContentLoaded', () => {
    // Obtener referencias a los elementos del DOM
    const htmlCode = document.getElementById('html-code');
    const cssCode = document.getElementById('css-code');
    const jsCode = document.getElementById('js-code');
    const previewFrame = document.getElementById('preview-frame');

    /**
     * Función para actualizar la vista previa en el iframe.
     * Construye un documento HTML completo con el código de los textareas.
     */
    function updatePreview() {
        // Obtenemos una referencia al documento dentro del iframe
        const previewDoc = previewFrame.contentWindow.document;

        // Escribimos el contenido en el iframe
        previewDoc.open();
        previewDoc.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <style>${cssCode.value}</style>
            </head>
            <body>
                ${htmlCode.value}
                <script>${jsCode.value}<\/script>
            </body>
            </html>
        `);
        previewDoc.close();
    }

    // Añadimos un "escuchador" a cada textarea.
    // Cada vez que el usuario escribe ('input'), se llama a updatePreview.
    htmlCode.addEventListener('input', updatePreview);
    cssCode.addEventListener('input', updatePreview);
    jsCode.addEventListener('input', updatePreview);

    // Llamamos a la función una vez al cargar la página para inicializar la vista previa.
    updatePreview();
});

/**
 * Función para cambiar entre las pestañas de los editores (HTML, CSS, JS).
 * Esto es principalmente para la vista en móvil.
 * @param {string} editorName - El nombre del editor a mostrar ('html', 'css', 'js').
 */
function openEditor(editorName) {
    const editors = document.querySelectorAll('.editor');
    const tabLinks = document.querySelectorAll('.tab-link');

    // Ocultar todos los editores
    editors.forEach(editor => {
        editor.classList.remove('active');
    });

    // Quitar la clase 'active' de todas las pestañas
    tabLinks.forEach(tab => {
        tab.classList.remove('active');
    });

    // Mostrar el editor seleccionado y marcar su pestaña como activa
    document.getElementById(editorName).classList.add('active');
    event.currentTarget.classList.add('active');
}
