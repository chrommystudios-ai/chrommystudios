let introActiveFlag = false;

export function isIntroActive(): boolean {
  return introActiveFlag;
}

export function setIntroActive(active: boolean): void {
  introActiveFlag = active;
}
