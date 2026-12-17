import { useEffect, useState } from 'react';

const useLetterClass = (delay = 3000) => {
    const [letterClass, setLetterClass] = useState('text-animate');

    useEffect(() => {
        const timer = setTimeout(() => {
            setLetterClass('text-animate-hover');
        }, delay);

        return () => clearTimeout(timer);
    }, [delay]);

    return letterClass;
};

export default useLetterClass;
