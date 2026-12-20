import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFaceFrown, faFaceFrownOpen, faFaceGrin, faFaceMeh, faFaceSmile } from '@fortawesome/free-solid-svg-icons'
import React, { lazy, Suspense, useState } from 'react'
const Chart = lazy(() => import('../Components/Chart'))


const MoodChart = ({ journalData }) => {

    const [maxMood, setMaxMood] = useState('')

    const moodIcons =
    {
        "Happy": <FontAwesomeIcon icon={faFaceGrin} color='rgb(236, 172, 53)' />,
        "Calm": <FontAwesomeIcon icon={faFaceSmile} color='rgb(58, 145, 116)' />,
        "Okay": <FontAwesomeIcon icon={faFaceMeh} color='rgb(82, 112, 139)' />,
        "Low": <FontAwesomeIcon icon={faFaceFrownOpen} color='rgb(93, 68, 134)' />,
        "Stressed": <FontAwesomeIcon icon={faFaceFrown} color='rgb(148, 92, 92)' />
    }

    return (
        <div className='glass-card flex flex-col gap-5 rounded-2xl px-10 py-10 bg-white'>
            <div className='flex justify-between items-center text-sm text-2'>
                <p className='font-semibold'>YOUR RHYTHM</p>
                <div id="iconContainer" className='flex gap-2 items-center'>
                    <p className='icon'>{moodIcons[maxMood]}</p>
                    <p>{maxMood && (`Mostly ${maxMood}`)}</p>
                </div>
            </div>
            <p className='font-1 text-3xl'>Mood this week</p>
            <div id="chartContainer" className='pb-5'>
                {journalData.length > 0 ? (
                    <Suspense fallback={<p>Loading...</p>}>
                        <Chart journalData={journalData} setMaxMood={setMaxMood} />
                    </Suspense>
                ) : (
                    <p className='text-center text-gray-600'>No data to display</p>
                )}
            </div>
        </div>
    )
}

export default React.memo(MoodChart)