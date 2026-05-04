import React from 'react';
import Chaiimage from '../images/image.png'

const ProfileIdCard = (
    {
        name = 'Ansh Kumar',
        gender = 'Male',
        phone = '(+91) 1234567890',
        email = 'abc@gmail.com',
        dob = '1 January 2000',
        street = 'ward no. 3, near KBC school',
        city = 'Mumbai',
        state = 'Mharashtra',
        country = 'India',
        postcode = '2403064',
        image
    }
) => {

    const fullAddress = `${street}, ${city}, ${state}, ${country}`;
    return (

        <div className="w-full max-w-[95%] md:max-w-4xl border border-zinc-800 bg-zinc-950 rounded-3xl shadow-2xl shadow-black overflow-hidden relative font-sans mx-auto ">


            <div className="relative z-20 w-full h-full p-6 sm:p-8 flex flex-col justify-between">


                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 grow">


                    <div className="w-2/3 sm:w-1/2 md:w-2/5 max-w-70 shrink-0">
                        <div className="aspect-square w-full bg-zinc-900 rounded-2xl border border-zinc-800 p-2 flex items-center justify-center overflow-hidden shadow-2xl">
                            {image ? (
                                <img
                                    src={image}
                                    alt={name}
                                    className="w-full h-full object-cover rounded-xl grayscale-20"
                                />
                            ) : (
                                <img
                                    src={Chaiimage}
                                    alt={name}
                                    className="w-full h-full object-cover rounded-xl grayscale-20"
                                />
                            )}
                        </div>
                    </div>


                    <div className="grow w-full space-y-4">


                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="grow p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Full Name</p>
                                <p className="text-xl font-medium text-zinc-100 truncate">{name}</p>
                            </div>
                            <div className="w-full sm:w-28 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl sm:text-center backdrop-blur-sm">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Gender</p>
                                <p className="text-xl font-medium text-zinc-100 truncate capitalize">{gender}</p>
                            </div>
                        </div>


                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm overflow-hidden">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Phone</p>
                                <p className="text-base font-medium text-zinc-300 truncate">{phone}</p>
                            </div>
                            <div className="flex-1 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm overflow-hidden">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Email</p>
                                <p className="text-base font-medium text-blue-400 truncate">{email}</p>
                            </div>
                        </div>


                        <div className="w-full p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm">
                            <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Date of Birth</p>
                            <p className="text-base font-medium text-zinc-300">{dob}</p>
                        </div>
                    </div>
                </div>


                <div className="flex flex-col   md:flex-row gap-4 mt-6 md:mt-8 pt-6 border-t border-zinc-800/60">
                    <div className="grow p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl">
                        <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Residential Address</p>
                        <p className="text-base font-bold text-zinc-300 line-clamp-2 sm:truncate ">{fullAddress}</p>
                    </div>
                    <div className="w-full md:w-36 p-4 bg-blue-600/10 border border-blue-500/20 rounded-2xl sm:text-center">
                        <p className="text-[10px] uppercase font-bold text-blue-400/60 tracking-[0.2em] mb-1">Postcode</p>
                        <p className="text-2xl font-bold text-blue-400 tabular-nums">{postcode}</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProfileIdCard;