import { heroData, popularStyles, subscriptions } from "../data/homeData.js";
import { styleFilters, stylesCatalog } from "../data/stylesData.js";
import { scheduleFilters, scheduleDays } from "../data/scheduleData.js";
import { studentProfile, upcomingClasses, studentNotifications } from "../data/studentData.js";
import { adminStats, adminSchedule, adminNotifications } from "../data/adminData.js";

const delay = (data) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(data), 200);
  });

export const mockApi = {
  getHome: () => delay({ heroData, popularStyles, subscriptions }),
  getStyles: () => delay({ styleFilters, stylesCatalog }),
  getSchedule: () => delay({ scheduleFilters, scheduleDays }),
  getStudent: () => delay({ studentProfile, upcomingClasses, studentNotifications }),
  getAdmin: () => delay({ adminStats, adminSchedule, adminNotifications })
};
