document.addEventListener('DOMContentLoaded', function() {
    const calendario = document.getElementById('calendario');
    const opcoes = {
        initialView: 'dayGridMonth',
        locale: 'pt-br',
        width: '500px',
        height: '500px',
        headerToolbar: {
            right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek',
            center: 'title',
            left: ''
        },
        eventClick: function(info) {
            const evento = info.event;
            const detalhes = `
                Nome: ${evento.title}
                Data: ${new Date(evento.start).toLocaleString('pt-BR')}
                Produto: ${evento.extendedProps.produto}
                Quantidade: ${evento.extendedProps.quantidade_uni}
                Telefone: ${evento.extendedProps.telefone}
                Comentários: ${evento.extendedProps.comentarios || 'Nenhum'}
            `;
            alert(detalhes);
            
        }
    };

    const calendarioJS = new FullCalendar.Calendar(calendario, opcoes);

    let reservaLS = window.localStorage.getItem('reservas');
    reservaLS = JSON.parse(reservaLS);

    for (let i = 0; i < reservaLS.length; i++) {
        const reserva = reservaLS[i];
        calendarioJS.addEvent({
            title: reserva['nome'],
            start: reserva['start'],
            extendedProps: {
                produto: reserva['produto'],
                quantidade_uni: reserva['quantidade_uni'],
                telefone: reserva['telefone'],
                comentarios: reserva['comentarios']
            }
        });
    }

    calendarioJS.render();
});