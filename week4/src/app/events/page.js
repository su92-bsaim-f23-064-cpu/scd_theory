'use client';

import Link from 'next/link';

export default function Events() {
    const events = [
        {
            id: 1,
            title: "Programming for everyone",
            date: "May 12, 2021",
            location: "Somestreet 25, 12345 San Somewhereo",
            image: "/image1.jpeg", // You can replace this with the matrix code image if you have it
        },
        {
            id: 2,
            title: "Networking for introverts",
            date: "May 30, 2021",
            location: "New Wall Street 5, 98765 New Work",
            image: "/image1.jpeg", // Placeholder
        },
        {
            id: 3,
            title: "Networking for extroverts",
            date: "April 10, 2022",
            location: "My Street 12, 10115 Broke City",
            image: "/image1.jpeg", // Placeholder
        },
    ];

    return (
        <div className="bg-gray-100 min-h-screen p-8 flex flex-col items-center">
            <h1 className="text-3xl font-bold mb-8 text-black">Upcoming Events</h1>

            <div className="w-full max-w-4xl space-y-6">
                {events.map((event) => (
                    <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row h-auto md:h-48">

                        {/* Image Section */}
                        <div className="w-full md:w-1/3 h-48 md:h-full relative">
                            <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content Section */}
                        <div className="w-full md:w-2/3 p-6 flex flex-col justify-between relative">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h2>
                                <div className="text-gray-600 font-semibold mb-1">{event.date}</div>
                                <div className="text-gray-500 italic text-sm">{event.location}</div>
                            </div>

                            <div className="mt-4 md:mt-0 self-end">
                                <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded shadow transition-colors flex items-center">
                                    Explore Event
                                    <span className="ml-2">→</span>
                                </button>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            <div className="mt-8">
                <Link href="/" className="text-blue-500 hover:underline">
                    Back to Counter
                </Link>
            </div>
        </div>
    );
}
