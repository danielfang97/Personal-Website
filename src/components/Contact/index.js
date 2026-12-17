import AnimatedLetters from '../AnimatedLetters';
import './index.scss';
import { useRef, useState } from 'react';
import Loader from 'react-loaders';
import emailjs from '@emailjs/browser';
import group from '../../assets/images/group.jpg';
import useLetterClass from '../../hooks/useLetterClass';

const Contact = () => {
    const letterClass = useLetterClass();
    const refForm = useRef();
    const [status, setStatus] = useState('idle');

    const sendEmail = (e) => {
        e.preventDefault();
        if (status === 'sending') {
            return;
        }

        setStatus('sending');

        emailjs.sendForm(
            'service_ra3xp0n',
            'template_4o6z74y',
            refForm.current,
            '1NL6Z_LqNKkfAD5R6'
        )
            .then(
                () => {
                    setStatus('sent');
                    refForm.current.reset();
                },
                () => {
                    setStatus('error');
                }
            );
    };

    return (
        <>
            <div className='container contact-page'>
                <div className='text-zone'>
                    <h1>
                        <AnimatedLetters
                            letterClass={letterClass}
                            strArray={['C', 'o', 'n', 't', 'a', 'c', 't', ' ', 'M', 'e']}
                            idx={15}
                        />
                    </h1>
                    <h3>
                        I am looking for opportunities following my graduation at the end of 2027.
                        If you have any other questions or requests, please feel free to fill out the form below.
                    </h3>
                    <div className='contact-form'>
                        <form ref={refForm} onSubmit={sendEmail}>
                            <ul>
                                <li className='half'>
                                    <label className='sr-only' htmlFor='contact-name'>Name</label>
                                    <input id='contact-name' type="text" name="name" placeholder='Name' required />
                                </li>
                                <li className='half'>
                                    <label className='sr-only' htmlFor='contact-email'>Email</label>
                                    <input id='contact-email' type="email" name="email" placeholder='Email' required />
                                </li>
                                <li>
                                    <label className='sr-only' htmlFor='contact-subject'>Subject</label>
                                    <input id='contact-subject' placeholder="Subject" type="text" name="subject" required />
                                </li>
                                <li>
                                    <label className='sr-only' htmlFor='contact-message'>Message</label>
                                    <textarea id='contact-message' placeholder='Message' name="message" required />
                                </li>
                                <li>
                                    <input
                                        type='submit'
                                        className='flat-button'
                                        value={status === 'sending' ? 'SENDING' : 'SEND'}
                                        disabled={status === 'sending'}
                                    />
                                </li>
                            </ul>
                            {status === 'sent' && (
                                <p className='form-status' role='status'>Message sent.</p>
                            )}
                            {status === 'error' && (
                                <p className='form-status form-status-error' role='alert'>
                                    The message could not be sent. Please try again.
                                </p>
                            )}
                        </form>
                    </div>
                </div>
                <div>
                    <img
                        className="group-photo"
                        src={group}
                        alt="Daniel Fang with the Genetic Logic Lab"
                    />
                </div>
            </div>
            <Loader type="pacman" />
        </>
    );
};

export default Contact;
