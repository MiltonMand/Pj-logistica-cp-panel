export default function showMessage (message, status) {
  if (status == "success") {
    Swal.fire({
      icon: "success",
      title: message,
      toast: true,
      position: "top-end", // canto superior direito
      showConfirmButton: false,
      timer: 3000, // desaparece em 2.5 segundos
      timerProgressBar: true,
      background: "#e8f9ee", // leve verde
      color: "#1e4620", // texto escuro
    });
  } else if (status == "error") {
    Swal.fire({
      icon: "error",
      title: message,
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 4000,
      timerProgressBar: true,
      background: "#ffffff", // leve vermelho
      color: "#611a15",
    });
  } else if (status == "alert") {
    Swal.fire({
      title: "Are you sure?",
      text: message,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, sign out",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#e3e3e3",
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Erro ao carregar a mensagem",
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 4000,
      timerProgressBar: true,
      background: "#ffffff", // leve vermelho
      color: "#611a15",
    });
  }
}


// export default function showMessage (message, status) {
//  alert(message)
// }