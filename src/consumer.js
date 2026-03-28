import 'dotenv/config';
import amqp from 'amqplib';
import NotesService from './NotesService.js';
import MailSender from './MailSender.js';
import Listener from './listener.js';

const init = async () => {
    const notesService = new NotesService();
    const mailSender = new MailSender();
    const listener = new Listener(notesService, mailSender);

    const connection = await amqp.connect({
        protocol: 'amqp', // atau 'amqps' untuk SSL
        hostname: process.env.RABBITMQ_HOST || 'localhost',
        port: process.env.RABBITMQ_PORT || 5672,
        username: process.env.RABBITMQ_USER || 'guest',
        password: process.env.RABBITMQ_PASSWORD || 'guest'
    });

    const channel = await connection.createChannel();

    await channel.assertQueue('export:notes', {
        durable: true,
    });

    channel.consume('export:notes', listener.listen, { noAck: true });
    console.log('Listening...');
};

init();