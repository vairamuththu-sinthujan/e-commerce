'use client';
import React, { useEffect, useState } from 'react';
import { useLottie } from 'lottie-react';

const EmailVerifyingLoading = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch('/lottie/sandyLoading.json') // path in public folder
            .then((res) => res.json())
            .then((data) => setAnimationData(data))
            .catch((err) => console.error('Failed to load animation', err));
    }, []);

    const options = {
        loop: true,
        autoplay: true,
        animationData,
    };

    const { View } = useLottie(options);

    if (!animationData) return null; // render nothing until JSON is loaded

    return <div>{View}</div>;
};

export default EmailVerifyingLoading;
