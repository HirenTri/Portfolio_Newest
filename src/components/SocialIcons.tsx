import {
FaGithub,
FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
useEffect(() => {
const social = document.getElementById("social") as HTMLElement | null;
if (!social) return;
const handlers: Array<() => void> = [];

social.querySelectorAll("span").forEach((item) => {
  const elem = item as HTMLElement;
  const link = elem.querySelector("a") as HTMLElement | null;
  if (!link) return;

  const rect = elem.getBoundingClientRect();
  let mouseX = rect.width / 2;
  let mouseY = rect.height / 2;
  let currentX = 0;
  let currentY = 0;

  const updatePosition = () => {
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    link.style.setProperty("--siLeft", `${currentX}px`);
    link.style.setProperty("--siTop", `${currentY}px`);

    requestAnimationFrame(updatePosition);
  };

  const onMouseMove = (e: MouseEvent) => {
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x < 40 && x > 10 && y < 40 && y > 5) {
      mouseX = x;
      mouseY = y;
    } else {
      mouseX = rect.width / 2;
      mouseY = rect.height / 2;
    }
  };

  document.addEventListener("mousemove", onMouseMove);
  handlers.push(() => document.removeEventListener("mousemove", onMouseMove));

  updatePosition();
});

return () => {
  handlers.forEach((remove) => remove());
};

}, []);

return ( <div className="icons-section"> <div className="social-icons" data-cursor="icons" id="social">
    <span>
      <a href="https://github.com/HirenTri" target="_blank" rel="noopener noreferrer">
        <FaGithub />
      </a>
    </span>

    <span>
      <a
        href="https://www.linkedin.com/in/hiren-trivedi-65a826250/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedinIn />
      </a>
    </span>

  </div>

  <a
    className="resume-button"
    href="https://leetcode.com/u/traveler1/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <HoverLinks text="LEETCODE" />
    <span>
      <TbNotes />
    </span>
  </a>

</div>

  );
};

export default SocialIcons;
