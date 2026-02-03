import Puspa from "./components/puspa/Puspa"
import Sidebar from "./components/sidebar/Sidebar"
import sidebarLogo from "./assets/sidebar-logo.png"
import sidebarLinkImg1 from "./assets/sidebar-link-img1.png"
import sidebarLinkImg2 from "./assets/sidebar-link-img2.png"
import sidebarLinkImg3 from "./assets/sidebar-link-img3.png"
import sidebarLinkImg4 from "./assets/sidebar-link-img4.png"
import sidebarLinkImg5 from "./assets/sidebar-link-img5.png"
import sidebaruser from "./assets/sidbar-user-logo.jpg"

const sidebar__links = [
  {
    img: sidebarLinkImg1,
    title: "Table"
  },
  {
    img: sidebarLinkImg2,
    title: "Menus"
  },
  {
    img: sidebarLinkImg2,
    title: "Order"
  },
  {
    img: sidebarLinkImg3,
    title: "Promos"
  },
  {
    img: sidebarLinkImg4,
    title: "Report"
  },
  {
    img: sidebarLinkImg5,
    title: "Settings"
  },
]

const puspa__categ = ['🍔 Burger', '🍕 Pizza','🍟 French fries','🥤 Soda' ,'🧃 Juice','🍗 Chicken']

import puspaCartimg1 from "./assets/puspa-cart-img1.jpg"

const puspa__cont = [
  {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
    {
    img: puspaCartimg1,
    title: 'Ultimate BBQ Bliss Burger',
    prise: '$13.99'
  },
]

const App = () => {
  return (
    <div className="transition-[all 0.3s ease] bg-[#F6F5F5] flex py-[20px] px-[20px] justify-between" style={{Width:'500vh'}}>
      <Sidebar logo={sidebarLogo} cont={sidebar__links} user={sidebaruser} profile={"Profile"}/>
      <Puspa title={"Puspa Food"} categ={puspa__categ} cont={puspa__cont}/>
      {/* <button style={{margin:'0 auto', padding:'10px 70px', cursor:'pointer', display:'flex', alignSelf:'center', borderRadius:'15px', color:'white', zIndex:'1000', position:'absolute', bottom:'0', alignItems:'center'}}>Order</button> */}
    </div>
  )
}

export default App
