document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendario');
  if (calendarEl) {
    const calendar = new FullCalendar.Calendar(calendarEl, {
      initialView: 'dayGridMonth',
      locale: 'pt-br',
      events: [
        {
          title: 'Evento Literário',
          start: '2025-09-20',
          description: 'Encontro para discussão de livros'
        },
        {
          title: 'Reunião de Estudo',
          start: '2025-09-22',
          description: 'Grupo de estudo na Sala de Reunião'
        }
      ],
      eventClick: function(info) {
        alert('Evento: ' + info.event.title + '\nDescrição: ' + info.event.extendedProps.description);
      }
    });
    calendar.render();
  }
});