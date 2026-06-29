import type { CourseWithPath } from "~/types/course"
import courseData from "../data/courseData"

interface CoursesReturn {
  courses:CourseWithPath[];
}

export const useCourses = ():CoursesReturn => {
  const courses = courseData.map(item => ({
    ...item,
    rating:item.rating.toFixed(1),
    reviewsCount:item.reviewsCount.toLocaleString(),
    studentCount:item.studentCount.toLocaleString(),
    path:`/course/${item.courseSlug}`,
  }))

  return {
    courses,
  }
}