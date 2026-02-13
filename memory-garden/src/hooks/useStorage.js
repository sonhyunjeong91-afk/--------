import { useState } from 'react';
import { storage } from '../firebase/config';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useStorage = () => {
    const [error, setError] = useState(null);
    const [url, setUrl] = useState(null);
    const [isPending, setIsPending] = useState(false);
    const { user } = useContext(AuthContext);

    const uploadFile = async (file) => {
        setError(null);
        setIsPending(true);

        try {
            // Create a storage reference: images/{uid}/{filename}
            // Adding a timestamp to filename to prevent overwriting same names
            const filePath = `images/${user.uid}/${Date.now()}_${file.name}`;
            const storageRef = ref(storage, filePath);

            const uploadTask = uploadBytesResumable(storageRef, file);

            return new Promise((resolve, reject) => {
                uploadTask.on(
                    'state_changed',
                    (snapshot) => {
                        // Observe state change events such as progress, pause, and resume if needed
                        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                        console.log('Upload is ' + progress + '% done');
                    },
                    (err) => {
                        // Handle unsuccessful uploads
                        console.error(err);
                        setError(err.message);
                        setIsPending(false);
                        reject(err);
                    },
                    async () => {
                        // Handle successful uploads on complete
                        try {
                            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                            setUrl(downloadURL);
                            setIsPending(false);
                            resolve(downloadURL);
                        } catch (err) {
                            console.error(err);
                            setError(err.message);
                            setIsPending(false);
                            reject(err);
                        }
                    }
                );
            });

        } catch (err) {
            console.error(err);
            setError(err.message);
            setIsPending(false);
            return null;
        }
    };

    return { uploadFile, url, error, isPending };
};
