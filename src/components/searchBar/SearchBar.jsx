import { formatPrice, displayTitle, productImage } from "../../utils/productDisplay";
import { useContext, useState } from "react";
import myContext from "../../context/myContext";
import { useNavigate } from "react-router";


const SearchBar = () => {
    const context = useContext(myContext);
    const { getAllProduct } = context
    // Search State 
    const [search, setSearch] = useState("");

    // Filter Search Data
    const filterSearchData = getAllProduct.filter((obj) => displayTitle(obj.title).toLowerCase().includes(search.trim().toLowerCase())).slice(0, 8)

    const navigate = useNavigate();

    return (
        <div className="relative w-full max-w-full">
            {/* search input  */}
            <div className="input flex justify-center">
                <input
                    type="text"
                    placeholder='Search here'
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && filterSearchData[0]) { navigate(`/productinfo/${filterSearchData[0].id}`); setSearch(''); } if (e.key === 'Escape') setSearch(''); }}
                    className='w-full max-w-full bg-white placeholder-gray-500 rounded-lg px-3 py-2 outline-none text-ink'
                />
            </div>

            {/* search drop-down  */}
            <div className=" flex justify-center">
                {search && <div className="absolute left-0 right-0 top-full block bg-white text-ink shadow-xl border border-ice z-50 my-1 rounded-lg px-2 py-2 max-h-80 overflow-y-auto">
                    {filterSearchData.length > 0 ?
                        <>
                            {filterSearchData.map((item, index) => {
                                return (
                                    <div key={index} className="py-2 px-2 cursor-pointer" 
                                    onClick={() => { navigate(`/productinfo/${item.id}`); setSearch(""); }}>
                                        <div className="flex items-center gap-2">
                                            <img className="h-10 w-10 shrink-0 rounded object-cover" src={productImage(item)} loading="lazy" alt="" />
                                            <span>{displayTitle(item.title)}<span className="block text-xs text-gray-500">{formatPrice(item)}</span></span>
                                        </div>
                                    </div>
                                )
                            })}
                        </>
                        :
                        <>
                            <div className="flex justify-center">
                                <img className=" w-20" src="https://cdn-icons-png.flaticon.com/128/10437/10437090.png" alt="img" />
                            </div>
                        </>}
                </div>
                }
            </div>
        </div>
    );
}

export default SearchBar;