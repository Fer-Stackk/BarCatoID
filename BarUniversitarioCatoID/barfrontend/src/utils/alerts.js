import Swal from 'sweetalert2'

const base = {
  confirmButtonColor: '#C41E3A',
  cancelButtonColor: '#555',
  confirmButtonText: 'Sí, continuar',
  cancelButtonText: 'Cancelar',
}

export const alertExito = (mensaje) =>
  Swal.fire({
    ...base,
    icon: 'success',
    title: 'Listo',
    text: mensaje,
    timer: 2200,
    showConfirmButton: false,
  })

export const alertError = (mensaje) =>
  Swal.fire({
    ...base,
    icon: 'error',
    title: 'Error',
    text: mensaje || 'Ocurrió un problema. Intente de nuevo.',
  })

export const alertConfirmar = (texto) =>
  Swal.fire({
    ...base,
    icon: 'warning',
    title: '¿Está seguro?',
    text: texto,
    showCancelButton: true,
  })

export const alertCargando = (texto = 'Procesando...') =>
  Swal.fire({
    title: texto,
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading(),
  })