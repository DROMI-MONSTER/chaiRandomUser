import { useEffect, useState } from 'react'
import Loading from './components/Loading';
import Card from './components/Card';


function App() {
    const [index, setIndex] = useState(0)
    const [data, setData] = useState(null)
    useEffect(() => {
        async function fetchingData() {
            try {
                const fetchedData = await fetch('https://api.freeapi.app/api/v1/public/randomusers')
                const response = await fetchedData.json();
                setData(response);
                console.log(response)
            } catch (error) {
                console.log(error)
            }
        }
        fetchingData()
    }, [])

    function previous() {
        setIndex(numb => Math.max(numb - 1, 0))
    }
    function next() {
        setIndex(numb => Math.min(numb + 1, 9))
    }

    if (!data) return (<Loading />)

    const dataInCard = data.data.data.map((detail) => (
        <Card
            name={`${detail.name.title}. ${detail.name.first} ${detail.name.last}`}
            gender={detail.gender}
            phone={detail.phone}
            email={detail.email}
            dob={new Date(detail.dob.date).toDateString().slice(4)}
            postcode={detail.location.postcode}
            street={`${detail.location.street.number} ${detail.location.street.name}`}
            city={detail.location.city}
            state={detail.location.state}
            country={detail.location.country}
            image={detail.picture.large}
        />
    ))

    return (
        <div className='bg-gray-900 text-white w-screen h-full min-h-screen  flex flex-col  justify-center items-center p-10'>
            {dataInCard[index]}
            <div className='mt-10 flex justify-between px-10 gap-10 w-screen md:px-40  lg:px-80 '>
                <button className="bg-blue-800 px-8 py-3 rounded-full  text-xl border-4 font-bold border-blue-950 tracking-widest hover:bg-blue-950"
                    onClick={previous}
                >
                    Previous
                </button>
                <button className="bg-blue-800 px-8 py-3 rounded-full  text-xl border-4 font-bold border-blue-950 tracking-widest hover:bg-blue-950"
                    onClick={next}
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default App
