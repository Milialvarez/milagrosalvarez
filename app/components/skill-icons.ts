import type { ComponentType } from "react";
import { FaAws, FaDatabase, FaDocker, FaJava, FaProjectDiagram, FaTheaterMasks } from "react-icons/fa";
import {
  SiAngular, SiFastapi, SiFlyway, SiGit, SiGooglegemini, SiHuggingface, SiJest, SiJunit5,
  SiLangchain, SiMysql, SiNestjs, SiNextdotjs, SiOpenai, SiPandas, SiPostgresql, SiPrisma,
  SiPytest, SiPython, SiPytorch, SiReact, SiSelenium, SiSequelize, SiSpringboot, SiStreamlit,
  SiTailwindcss, SiTypescript,
} from "react-icons/si";

type IconComponent = ComponentType<{ size?: number; className?: string }>;

/** Los nombres coinciden con el campo `icon` de las skills en data.ts. */
export const skillIcons: Record<string, IconComponent> = {
  FaAws, FaDatabase, FaDocker, FaJava, FaProjectDiagram, FaTheaterMasks,
  SiAngular, SiFastapi, SiFlyway, SiGit, SiGooglegemini, SiHuggingface, SiJest, SiJunit5,
  SiLangchain, SiMysql, SiNestjs, SiNextdotjs, SiOpenai, SiPandas, SiPostgresql, SiPrisma,
  SiPytest, SiPython, SiPytorch, SiReact, SiSelenium, SiSequelize, SiSpringboot, SiStreamlit,
  SiTailwindcss, SiTypescript,
};
