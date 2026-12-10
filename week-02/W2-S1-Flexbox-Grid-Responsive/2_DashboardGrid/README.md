# Exercise 2: Dashboard grid

20 minutes · individual or pairs

## User story

As a developer, I want to build page layouts with CSS Grid so I can create dashboards and app screens quickly.

## Brief

Lay out the starter task dashboard with CSS Grid: header, sidebar, main and footer, using grid-template-areas.

Then answer the three questions in the README and check each answer by changing the CSS.

## Acceptance criteria

- The dashboard uses display: grid with named areas
- Fixed-width sidebar and a flexible main area using fr
- The task cards inside main use a responsive gallery grid
- All three README questions answered, with what you saw when you tested them

## Suggested steps

1. Open 2_DashboardGrid with Live Server
2. Add display: grid and grid-template-columns and rows to .dashboard
3. Draw the areas with grid-template-areas and assign each child
4. Lay out the task cards with repeat, auto-fit and minmax
5. Answer the questions, then commit

## Files

- `index.html`: the dashboard (don't change it)
- `css/style.css`: build the grid here

## Questions

1. What do `250px` and `1fr` mean in `grid-template-columns: 250px 1fr`? What changes if you use `500px` instead of `1fr`?
2. With `grid-template-rows: auto 1fr auto`, what decides the height of each row? What happens if you change `1fr` to `auto`?
3. How would you keep a 16px gap between columns but have no gap between rows?

Test each answer by changing the CSS, and write what you saw.
 ## Answers 
1. It means that you get a fixed sidebar and a flexible main area. If you change the 1fr to 500 px, it will add in another column that also shortens the length of the rows by one columns width.
2. Auto determines the height of each row, as it makes the track fit it's contents. If you change 1fr to auto, it makes the header deeper and reduces the size of the sidebar/main area.
3. You would use column-gap to create gaps between columns without creating gaps between rows.
