# AI - Answers

## Question 1
The id shown on `http://localhost:1234/v1/models` is `granite-4.0-micro` (it is the first id in the `data` list).

## Question 2
The style property is `alignSelf`. In `MessageBubble.tsx`, the user bubble has `alignSelf: 'flex-end'` so it goes to the right, and the assistant bubble has `alignSelf: 'flex-start'` so it goes to the left.

## Question 3
About 2 seconds for a short explanation: I asked "What is a loop?" in Explain mode and the answer appeared in 2.1 seconds. Longer answers with lists or code took more time: 4.7 seconds for Fix my code, 6.3 seconds for Flashcards and 4.3 to 7.5 seconds for a revision plan. The first answer can be slower while the model loads into memory.

## Question 4
In STEP-4 there was no error handling, so the question bubble appeared on the right but nothing else happened: no answer came and there was no error message in the app. The failed request only threw an unhandled promise rejection in the console, so the screen just stayed the same.

This is a problem for a user because they wait for an answer that will never come, and the app gives no clue about what is wrong: they cannot tell if the server is off, the model is still loading, or the app is broken. After STEP-5, in the same situation the red message "Cannot reach LM Studio. Is the server started, with a model loaded?" is shown instead, and the Send button works again.

## Question 5
- `try` runs the code that can fail: it calls `await askModel(...)`, and if the model answers, it creates the assistant message and adds it to the list.
- `catch` runs when something inside `try` throws an error (for example the server is stopped). It sets the `error` state, which shows the red message, so the app does not crash and the user knows what happened.
- `finally` always runs, whether the request worked or failed. It sets `loading` back to `false`, which removes the "Thinking…" spinner and makes the Send button active again. If `setLoading(false)` were only in `try`, a failure would leave the spinner on forever.

## Question 6
Topic: Photosynthesis. The question the model asked me was:

> What is the main purpose of photosynthesis in plants?

## Question 7
My mode is called **Revision plan**. The instruction sent to the model is:

```
You are a study coach. Make a short revision plan for the topic the student gives, with 3 steps and one quick self-check question.
```

I tested it with three topics: "SQL joins", "React hooks" and "Binary search". One answer I am happy with (topic: "SQL joins", took 6.9 seconds):

---

**Revision Plan: SQL Joins**

1. Understand the different types of joins:
   - INNER JOIN
   - LEFT (OUTER) JOIN
   - RIGHT (OUTER) JOIN
   - FULL (OUTER) JOIN
   - CROSS JOIN

2. Learn how each join works and when to use them:
   - INNER JOIN: returns records that have matching values in both tables.
   - LEFT (OUTER) JOIN: returns all records from the left table, and the matched records from the right table.
   - RIGHT (OUTER) JOIN: returns all records from the right table, and the matched records from the left table.
   - FULL (OUTER) JOIN: returns all records when there is a match in either left or right table.
   - CROSS JOIN: returns the Cartesian product of the two tables.

3. Practice writing SQL queries using joins:
   - Create sample tables with some data.
   - Write SELECT statements that use different types of joins to combine data from these tables.
   - Run the queries and verify the results.

**Quick Self-Check Question:**
Which join would you use if you want to retrieve all records from a table named 'employees' and only the matching records from a table named 'departments'?

---

## Bonus
- **Clear button:** a Clear button in the modes row empties the conversation and removes any error message.
- **Flashcards mode:** asks the model for 5 flashcards and tells it to answer only with a JSON array like `[{"question": "...", "answer": "..."}]`. The app finds the JSON in the answer, parses it, and displays each card with the question in bold and the answer below it. If the answer is not valid JSON, it is shown as a normal message bubble. I tested it with "OSI model" and got 5 cards.
