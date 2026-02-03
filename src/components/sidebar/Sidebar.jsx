import { useState } from "react"

const Sidebar = ({logo, cont, user, profile}) => {
    const [show, setShow] = useState(false)
    console.log("s");
  return (
    <div className="w-[30%] items-center flex h-[100%]" style={{position:'sticky', top:'0', left:'0',}}>
    <div className="flex flex-col justify-between bg-[white] py-[20px] px-[20px] rounded-[10px] items-center h-[100%] transition-[all 0.3s ease]">
        <button onClick={()=> setShow(!show)} className="cursor-pointer bg-inherit w-[50px] h-[50px]"><img src={logo} alt="" /></button>
        <ul className="flex flex-col gap-[20px] mt-[100px] mb-[100px]">
            {
            cont.map((link,index) => {
                return <li className={`gap-[5px] ${show ? 'items-start' : 'items-center'} flex flex-col`} key={index}>
                     <a id="sidebar--link" href="#" className={`transition-[all 0.3s ease-in-out] items-center rounded-[5px] py-[10px] px-[10px] curosr-pointer gap-[10px] flex ${show ? "flex-row" : 'flex-col'}`}><img className="w-[20px] h[20px]" src={link.img} alt="" /> {link.title}</a>
                </li>
            })
            }
        </ul>

        <div className="flex flex-col gap-[10px] items-center">
            <img src={user} alt="" className="w-[50px] h-[50px] rounded-4xl"/>
            <p>{profile}</p>
        </div>
    </div>
    </div>
  )
}

export default Sidebar
