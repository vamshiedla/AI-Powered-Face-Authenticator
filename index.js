const socialIconButtons = document.getElementsByClassName('social-icon')

function postToSocialMedia(classList) {
  const content = `Check out my cool generative AI Project 😎 \n${window.location.href.toString()}`
  if (classList.contains('twitter')) {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      content,
    )}`
    window.open(url)
  } else if (classList.contains('linkedin')) {
    const url = `https://www.linkedin.com/share?text=${encodeURIComponent(
      content,
    )}`
    window.open(url)
  } else if (classList.contains('whatsapp')) {
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(content)}`,
    )
  }
}

const addEventListenersToSocialIconButton = () => {
  for (let i = 0; i < socialIconButtons.length; i++) {
    socialIconButtons[i].addEventListener('click', () =>
      postToSocialMedia(socialIconButtons[i].classList),
    )
  }
}

addEventListenersToSocialIconButton()

const skillIcon = document.getElementsByClassName('tooltip')

const addEventListenersToSkillIcon = () => {
  for (let i = 0; i < skillIcon.length; i++) {
    skillIcon[i].addEventListener('click', e => {
      console.log(e.target)
      updateDescription(e.target.id)
    })
  }
}

addEventListenersToSkillIcon()

const descriptionDiv = document.getElementsByClassName('about-section')
const updateDescription = id => {
  let description = ''

  switch (id) {
    case 'googleColab':
      description =
        'React.js:  a JavaScript library developed by Facebook for building user interfaces (UI), especially for single-page applications. It allows developers to create reusable UI components and manage the state of applications efficiently.'
      break
    case 'gradio':
      description =
        'TensorFlow.js: a JavaScript library developed by Google that enables you to define, train, and run machine learning (ML) models directly in the browser or on Node.js. It allows developers to leverage machine learning in client-side and server-side JavaScript applications, making it highly accessible for web developers.'
      break
    case 'openAi':
      description =
        "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine that allows developers to run JavaScript on the server-side. It is used to build scalable and fast web applications, particularly for handling real-time and event-driven applications. "
      break
    case 'playHt':
      description =
        'BlazeFace: BlazeFace is a lightweight, real-time face detection model developed by Google. It efficiently detects faces in images or video streams, even on mobile devices, by using a small, fast model optimized for performance and accuracy.'
      break
    case 'huggingFace':
      description =
        'Teachable Machine: Teachable Machine is a web-based tool by Google that allows users to create custom machine learning models without coding. It enables users to train models to recognize various classes (e.g., images, sounds) by simply providing example data. These models can then be exported and used in applications or integrated with other tools.'
      break
    case 'langChain':
      description =
        'LangChain: Seamlessly combine Large Language Models (LLMs) with external computation/data. Build chatbots, analyze data effortlessly. Open source for contributions.'
      break
    case 'BlazeFace':
      description =
        'BlazeFace: BlazeFace is a lightweight, real-time face detection model developed by Google. It efficiently detects faces in images or video streams, even on mobile devices, by using a small, fast model optimized for performance and accuracy.'
    default:
      description = 'Description of the selected icon will appear here.'
  }
  for (let i = 0; i < descriptionDiv.length; i++) {
    descriptionDiv[i].textContent = description
  }
}

updateDescription('googleColab')
