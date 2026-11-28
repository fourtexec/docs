import type { ProjectDoc } from '../types/docs';
import { AI_SECURITY_PROJECTS } from './projects/aiSecurity';
import { DESKTOP_INFRA_PROJECTS } from './projects/desktopInfra';
import { MOBILE_WEB_PROJECTS } from './projects/mobileWeb';
import { SYSTEMS_CLI_PROJECTS } from './projects/systemsCli';

export const PROJECTS: ProjectDoc[] = [
  ...MOBILE_WEB_PROJECTS,
  ...SYSTEMS_CLI_PROJECTS,
  ...DESKTOP_INFRA_PROJECTS,
  ...AI_SECURITY_PROJECTS,
].sort((a, b) => Number(a.index) - Number(b.index));
