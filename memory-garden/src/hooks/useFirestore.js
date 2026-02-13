import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';

export const useFirestore = (collectionName) => {
    const [documents, setDocuments] = useState([]);
    const [error, setError] = useState(null);
    const [isPending, setIsPending] = useState(false);

    // Collection reference
    const ref = collection(db, collectionName);

    // Add a document
    const addDocument = async (doc) => {
        setError(null);
        setIsPending(true);

        try {
            const createdAt = Timestamp.fromDate(new Date());
            await addDoc(ref, { ...doc, createdAt });
            setIsPending(false);
            return true;
        } catch (err) {
            console.error(err);
            setError('저장에 실패했습니다.');
            setIsPending(false);
            return false;
        }
    };

    // Get real-time documents (for Gallery)
    useEffect(() => {
        setIsPending(true);

        // Order by created date descending
        const q = query(ref, orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            let results = [];
            snapshot.docs.forEach(doc => {
                results.push({ ...doc.data(), id: doc.id });
            });

            setDocuments(results);
            setIsPending(false);
            setError(null);
        }, (err) => {
            console.error(err);
            setError('데이터를 불러오는데 실패했습니다.');
            setIsPending(false);
        });

        return () => unsubscribe();
    }, [collectionName]);

    return { addDocument, documents, error, isPending };
};
