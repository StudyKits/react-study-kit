// import { useState } from "react";

// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@radix-ui/react-popover";
// import { useQuery } from "convex/react";
// import { format, isSameDay } from "date-fns";
// import type { ActiveModifiers, DayContentProps } from "react-day-picker";

// import { api } from "@/convex/_generated/api";

// import { Calendar } from "./ui/calendar";
// import { Card } from "./ui/card";

// export const ActivityCalendar = () => {
//   const currentDate = new Date();

//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [popoverOpen, setPopoverOpen] = useState(false);
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>();
//   const [selectedMonth, setSelectedMonth] = useState<Date>(currentDate);

//   const activites = useQuery(api.activities.getActivitiesByMonth, {
//     month: selectedMonth.getMonth() + 1,
//     year: selectedMonth.getFullYear(),
//   });

//   const selectedDayActivities = activites?.filter(
//     (activity) =>
//       selectedDate && isSameDay(new Date(activity._creationTime), selectedDate),
//   );

//   const handleDateClick = (
//     day: Date,
//     _: ActiveModifiers,
//     event: React.MouseEvent,
//   ) => {
//     setMousePosition({ x: event.clientX, y: event.clientY });
//     setSelectedDate(day);

//     const dateActivities = activites?.filter(
//       (activity) => day && isSameDay(activity._creationTime, day),
//     );

//     if (dateActivities?.length) {
//       setPopoverOpen(true);
//     }
//   };

//   const CalendarDayContent = (props: DayContentProps) => {
//     const dayActivities = activites?.filter((activity) =>
//       isSameDay(new Date(activity._creationTime), props.date),
//     );

//     return (
//       <div className="flex flex-col items-center justify-center">
//         {!!dayActivities?.length && (
//           <div className="absolute left-1 top-1 h-1 w-1 bg-red-400" />
//         )}
//         <span>{props.date.getDate()}</span>
//       </div>
//     );
//   };

//   return (
//     <div className="flex flex-col items-center space-y-2">
//       <Card className="p-4">
//         <Calendar
//           components={{ DayContent: CalendarDayContent }}
//           mode="single"
//           month={selectedMonth}
//           onDayClick={handleDateClick}
//           onMonthChange={setSelectedMonth}
//         />
//       </Card>
//       <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
//         <PopoverTrigger asChild>
//           <button
//             style={{
//               position: "absolute",
//               left: mousePosition.x,
//               top: mousePosition.y,
//             }}
//           />
//         </PopoverTrigger>
//         <PopoverContent>
//           <Card className="space-y-2 p-4">
//             {selectedDayActivities?.map((activity) => {
//               const date = new Date(activity._creationTime);

//               return (
//                 <div key={activity._id}>
//                   <div>
//                     <span className="text-xs text-muted-foreground">
//                       {format(date, "h:mm a")}
//                     </span>
//                   </div>
//                   <div>
//                     <span>{activity.details}</span>
//                   </div>
//                 </div>
//               );
//             })}
//           </Card>
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// };
