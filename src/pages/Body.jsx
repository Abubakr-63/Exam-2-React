import BasicButtons from "../components/Button";
import imgLogo from "../assets/Illustration.png"
import companyLogo from "../assets/Company logo.png"
import companyLogo1 from "../assets/Company logo (1).png"
import companyLogo2 from "../assets/Company logo (2).png"
import companyLogo3 from "../assets/Company logo (3).png"
import companyLogo4 from "../assets/Company logo (4).png"
import companyLogo5 from "../assets/Company logo (5).png"
import { useEffect, useState } from "react";
import illustartion1 from "../assets/Illustration (1).png"
import illustartion2 from "../assets/Illustration (2).png"
import illustartion3 from "../assets/Illustration (3).png"
import illustartion4 from "../assets/Illustration (4).png"
import illustartion5 from "../assets/tokyo-sending-messages-from-one-place-to-another 1.png"
import illustartion6 from "../assets/tokyo-volumetric-analytics-of-different-types-in-web-browsers 2.png"
import Card from "../components/Card";
import illustartionSec5 from "../assets/Illustration (5).png"
import { ArrowOutward } from "@mui/icons-material";
import ProcessAccordion from "../components/ProcessAccordion";
import TeamGrid from "../components/TeamGrid";
import axios from "axios";
import { API } from "../api/API";
import MemberModal from "../components/MemderModal";
import TestimonialSlider from "../components/TestimonialSlider";

export default function Body(){
    const [users, setUsers] = useState([]);
    async function getUsers() {
        try {
            const {data} = await axios.get(API);
            setUsers(data);
        } catch (error) {
            console.log(error)
        }
    }

    async function deleteUser(id) {
        try {
            await axios.delete(`${API}/${id}`);
            getUsers()
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getUsers();
    }, []);

    return (
        <body>
            <section className="container mx-auto flex md:flex-row flex-col-reverse p-5 items-center">
                <aside className="flex items-start flex-col gap-10">
                    <h1 className="font-bold text-4xl">Navigating the digital landscape for success</h1>
                    <p>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
                    <BasicButtons variant={"contained"} text={"Book a consultation"}/>
                </aside>
                <img src={imgLogo} alt="" />
            </section>
            <section className="container mx-auto flex justify-between md:flex-nowrap flex-wrap p-5 items-center">
                <div>
                    <img src={companyLogo} alt="" />
                </div>
                <div>
                    <img src={companyLogo1} alt="" />
                </div>
                <div>
                    <img src={companyLogo2} alt="" />
                </div>
                <div>
                    <img src={companyLogo3} alt="" />
                </div>
                <div>
                    <img src={companyLogo4} alt="" />
                </div>
                <div>
                    <img src={companyLogo5} alt="" />
                </div>
            </section>
            <section className="container mx-auto flex justify-between flex-col items-start p-5">
                <div className="flex gap-5 items-center">
                    <h1 className="bg-[#B9FF66] text-2xl p-3 rounded-md font-bold">Services</h1>
                    <p className="md:w-140">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
                </div><br />
                <div className="md:grid flex flex-col grid-cols-2 justify-between w-full gap-20">
                <Card bgColor={'#B9FF66'} buttonColor={'#191A23'} textColor={'#B9FF66'} image={illustartion1}/>
                <Card bgColor={'#B9FF66'} buttonColor={'#191A23'} textColor={'#B9FF66'} image={illustartion2}/>
                <Card bgColor={'#B9FF66'} buttonColor={'#191A23'} textColor={'#B9FF66'} image={illustartion3}/>
                <Card bgColor={'#B9FF66'} buttonColor={'#191A23'} textColor={'#B9FF66'} image={illustartion4}/>
                <Card bgColor={'#B9FF66'} buttonColor={'#191A23'} textColor={'#B9FF66'} image={illustartion5}/>
                <Card bgColor={'#B9FF66'} buttonColor={'#191A23'} textColor={'#B9FF66'} image={illustartion6}/>
                </div>
            </section><br /><br />
            <section className="container bg-[#F3F3F3] rounded-4xl md:h-70 mx-auto flex md:flex-row flex-col-reverse justify-between p-5 items-center">
                <aside className="flex items-start flex-col gap-10">
                    <h1 className="font-bold text-4xl">Let’s make things happen</h1>
                    <p className="md:w-100">Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
                    <BasicButtons text={'Get your free proposal'} variant={'contained'} />
                </aside>
                <div className="md:block hidden">
                    <img src={illustartionSec5} alt="" />
                </div>
            </section><br /><br />
            <section className="container mx-auto flex justify-between flex-col items-start p-5">
                <div className="flex gap-5">
                    <h1 className="bg-[#B9FF66] text-2xl p-3 rounded-md font-bold">Case Studies</h1>
                    <p className="md:w-140">Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
                </div><br />
                <div className="bg-[#191A23] flex items-center justify-between gap-10 md:p-15 p-10 rounded-4xl">
                    <div>
                        <p className="text-white">For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                        <button className="text-[#B9FF66]">Learn more <ArrowOutward/></button>
                    </div>
                    <div className="border-x-white border-x-2 px-5 md:block hidden">
                        <p className="text-white">For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                        <button className="text-[#B9FF66]">Learn more <ArrowOutward/></button>
                    </div>
                    <div className="md:block hidden">
                        <p className="text-white">For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
                        <button className="text-[#B9FF66]">Learn more <ArrowOutward/></button>
                    </div>
                </div>
            </section><br />
            <section className="container mx-auto flex justify-between flex-col items-start p-5">
                <div className="flex gap-5">
                    <h1 className="bg-[#B9FF66] text-2xl p-3 rounded-md font-bold">Our Working Process </h1>
                    <p className="md:w-140">Step-by-Step Guide to Achieving Your Business Goals</p>
                </div>
                <ProcessAccordion/>
            </section>
            <section className="container mx-auto flex justify-between flex-col items-start p-5">
                <div className="flex gap-5">
                    <h1 className="bg-[#B9FF66] text-2xl p-3 rounded-md font-bold">Team</h1>
                    <p className="md:w-140">Meet the skilled and experienced team behind our successful digital marketing strategies</p>
                </div>
                <TeamGrid/>
                <div className="flex justify-end w-full">
                <BasicButtons variant={'contained'} text={'Add User'}/>
                </div>
            </section><br />
            <section className="container mx-auto flex flex-wrap gap-5 justify-center items-center p-5 border rounded-3xl shadow-2xl">
                {users.length > 0 ? users.map((elem, index) => (
                    <div key={index} className="border p-3 rounded-3xl">
                        <div className="flex gap-5">
                        <img className="w-20 rounded-full" src={elem.img} alt="" />
                        <div>
                        <p>{elem.name}</p>
                        <p>{elem.phone}</p>
                        <p>{elem.status ? 'Active' : 'Inactive'}</p>
                        </div>
                        </div><br />
                        <div className="flex items-center gap-3 justify-between">
                            <BasicButtons variant={"contained"} text={'Edit'}/>
                            <BasicButtons onClick={() => deleteUser(elem.id)} variant={"contained"} text={'Delete'}/>
                            <BasicButtons variant={"contained"} text={'Profile'}/>
                        </div>
                    </div>
                )) : 'Users Not Found'}
            </section><br />
            <TestimonialSlider/>
            <section className="container mx-auto flex justify-between flex-col items-start p-5">
                <div className="flex gap-5">
                    <h1 className="bg-[#B9FF66] text-2xl p-3 rounded-md font-bold">Contact Us</h1>
                    <p className="md:w-140">Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
                </div>
            </section>
            <MemberModal open={false}/>
        </body>
    )
}