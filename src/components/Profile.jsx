import ProfilePicture from "./ProfilePicture.jsx"
import AboutMe from "./AboutMe.jsx"
import Skills from "./skills.jsx"
import Button from "./Button.jsx"
import '../style/styles.css'
export default function Profile () {
    return (
        <>
        <div className="Picture"><ProfilePicture /></div>
        <div className="About"><AboutMe /></div>
        <div className="Skills"><Skills /></div>
        <div className="Button"><Button /></div>
        </>
    )
}