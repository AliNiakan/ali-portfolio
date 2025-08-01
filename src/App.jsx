import './reset.css';
import './App.css';
import SkillCircle from './components/SkillCircle.jsx';
import ProfilePhoto from './assets/pfp.webp';
import { Typewriter } from 'react-simple-typewriter'


function App() {
  const skills = [
    { skill: 'React', percentage: 75 },
    { skill: 'Node.js', percentage: 75 },
    { skill: 'JavaScript', percentage: 80 },
    { skill: 'HTML/CSS', percentage: 85 },
    { skill: 'TypeScript', percentage: 60 },
    { skill: 'Python', percentage: 20 },
  ];

  const certifications = [
    { name: 'React.js', source: 'MyGreatLearning', url: 'https://www.mygreatlearning.com/certificate/FDCUAPUX' },
    { name: 'Typescript in React', source: 'Roocket', url: 'https://roocket.ir/certifications/0f9d514f-4286-46d2-bdbe-302a349d2192/' },
    { name: 'Flexbox', source: 'Roocket', url: 'https://roocket.ir/certifications/6862ce2c-43e2-48d2-a3a8-2bd31af42874/' },
    { name: 'CSS', source: 'Roocket', url: 'https://roocket.ir/certifications/09022cb7-46a4-4871-aa1f-f48a9c195488/' },
    { name: 'Node.js', source: 'Roocket', url: 'https://roocket.ir/certifications/e17ef1ad-4132-4f4e-bc42-ededb5abc463/' },
  ]

  const languages = [
    { name: 'Persian', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ]

  const social = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ali-niakan-40467624b/',
      icon: 'https://cdn-icons-png.flaticon.com/512/174/174857.png'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/AliNiakan/',
      icon: 'https://cdn-icons-png.flaticon.com/512/733/733553.png'
    }, {
      name: 'Email',
      url: 'mailto:aliniakan.06@gmail.com',
      icon: 'https://cdn-icons-png.flaticon.com/512/732/732200.png'
    }, {
      name: 'Telegram',
      url: 'https://t.me/Will_Never_Fade_Away',
      icon: 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png'
    },
  ]

  return (
    <div className="container container-row">
      <div className="profile wrapper">
        <div className="profile-image-wrapper">
          <img
            src={ProfilePhoto}
            alt="Profile"
            className="profile-image"
          />
        </div>
        <h1>Ali Niakan</h1>
        <h2>Frontend Developer</h2>
        <p className="typing-text">
          <Typewriter
            words={[
              `I'm a ${new Date().getFullYear() - 2006}-year-old student passionate about coding.`,
              'Front-end & back-end developer, I’ve learned programming through self-study and personal projects.',
              'React, Node.js, TypeScript, HTML/CSS...',
            ]}
            loop={false}
            cursor
            cursorStyle="|"
            typeSpeed={50}
            deleteSpeed={30}
            delaySpeed={1200}
          />
        </p>

      </div>

      <div className="information-section">

        <div className="skills wrapper">
          {skills.map((item, i) => (
            <SkillCircle key={i} skill={item.skill} percentage={item.percentage} />
          ))}
        </div>

        <div className='certifications wrapper'>
          <h2>Certifications</h2>
          {certifications.map((certification, i) => (
            <a target="_blank" href={certification.url} key={i} className="certification">
              <p href={certification.url} className="certification-text">{certification.name} by {certification.source}</p>
            </a>
          ))
          }
        </div>

        <div className='language wrapper'>
          <h2>Languages</h2>
          <ul>
            {languages.map((language, i) => (
              <li key={i}>
                {language.name} - {language.level}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className='contact wrapper'>
        <h2>Contact me?</h2>
        <ul className='social-list'>
          {social.map((item, i) => (
            <li key={i}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <img src={item.icon} alt={item.name} className="social-icon" />
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default App;
