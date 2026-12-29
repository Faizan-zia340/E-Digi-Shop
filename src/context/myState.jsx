/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import MyContext from './myContext';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, fireDB } from '../firebase/FirebaseConfig';
import { fetchProfile } from '../protectedRoute/AuthGuard';
import toast from 'react-hot-toast';
import { LOCAL_PRODUCTS, normalizeProduct, dedupeProducts } from '../utils/productDisplay';
import { validId } from '../utils/security';

function MyState({ children }) {
    // Loading State 
    const [loading, setLoading] = useState(false);

    // User State
    const [getAllProduct, setGetAllProduct] = useState([]);

    /**========================================================================
     *                          GET All Product Function
     *========================================================================**/

    const getAllProductFunction = async () => {
        setLoading(true);
        try {
            const q = query(
                collection(fireDB, "products"),
                orderBy('time')
            );
            const data = onSnapshot(q, (QuerySnapshot) => {
                let productArray = [];
                QuerySnapshot.forEach((doc) => {
                    productArray.push({ ...doc.data(), id: doc.id });
                });
                const normalized = productArray.map(normalizeProduct);
                const cats = new Set(normalized.map((x) => String(x.category || '').toLowerCase()));
                const locals = LOCAL_PRODUCTS.filter((x) => x.id === 'local-google-pixel-8'
                    ? !normalized.some((y) => y.title === 'Google Pixel 8')
                    : !cats.has(x.category));
                setGetAllProduct(dedupeProducts([...normalized, ...locals]));
                setLoading(false);
            }, () => setLoading(false));
            return () => data;
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }


    // Order State 
    const [getAllOrder, setGetAllOrder] = useState([]);


    /**========================================================================
     *                           GET All Order Function
     *========================================================================**/

    const getAllOrderFunction = async () => {
        setLoading(true);
        try {
            const current = auth.currentUser;
            if (!current) { setGetAllOrder([]); setLoading(false); return; }
            const profile = await fetchProfile(current.uid);
            const q = profile?.role === 'admin'
                ? query(collection(fireDB, "order"), orderBy('time'))
                : query(collection(fireDB, "order"), where('userid', '==', current.uid));
            const data = onSnapshot(q, (QuerySnapshot) => {
                let orderArray = [];
                QuerySnapshot.forEach((doc) => {
                    orderArray.push({ ...doc.data(), id: doc.id });
                });
                setGetAllOrder(orderArray);
                setLoading(false);
            }, () => setLoading(false));
            return () => data;
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }


    // Delete oder Function
    const deleteProduct = async (id) => {
        setLoading(true)
        try {
            if (!validId(id)) throw new Error('Invalid order');
            await deleteDoc(doc(fireDB, 'order', id))
            toast.success('Order Deleted successfully')
            getAllOrderFunction();
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }


    // user State 
    const [getAllUser, setGetAllUser] = useState([]);


    /**========================================================================
     *                           GET All Users Function
     *========================================================================**/

    const getAllUserFunction = async () => {
        setLoading(true);
        try {
            const current = auth.currentUser;
            const profile = current ? await fetchProfile(current.uid) : null;
            if (profile?.role !== 'admin') { setGetAllUser([]); setLoading(false); return; }
            const q = query(collection(fireDB, "user"), orderBy('time'));
            const data = onSnapshot(q, (QuerySnapshot) => {
                let userArray = [];
                QuerySnapshot.forEach((doc) => {
                    userArray.push({ ...doc.data(), id: doc.id });
                });
                setGetAllUser(userArray);
                setLoading(false);
            }, () => setLoading(false));
            return () => data;
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    useEffect(() => {
        getAllProductFunction();
        return onAuthStateChanged(auth, () => {
            getAllOrderFunction();
            getAllUserFunction();
        });
    }, []);
    return (
        <MyContext.Provider value={{
            loading,
            setLoading,
            getAllProduct,
            getAllProductFunction,
            getAllOrder,
            deleteProduct,
            getAllUser
        }}>
            {children}
        </MyContext.Provider>
    )
}

export default MyState