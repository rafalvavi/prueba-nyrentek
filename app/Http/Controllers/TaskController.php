<?php

namespace App\Http\Controllers;

use App\Http\Requests\TaskRequest;
use App\Models\Task;

class TaskController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
    }

    public function index()
    {
        $tasks = auth()->user()->tasks()->orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'tasks' => $tasks,
        ]);
    }

    public function store(TaskRequest $request)
    {
        $task = auth()->user()->tasks()->create($request->validated());

        return response()->json([
            'message' => 'Tarea creada exitosamente',
            'task' => $task,
        ], 201);
    }

    public function show(Task $task)
    {
        $this->authorize('view', $task);
        
        return response()->json([
            'task' => $task,
        ]);
    }

    public function update(TaskRequest $request, Task $task)
    {
        $this->authorize('update', $task);

        $task->update($request->validated());

        if ($request->has('completed')) {
            if ($request->completed) {
                $task->markAsCompleted();
            } else {
                $task->markAsIncomplete();
            }
        }

        return response()->json([
            'message' => 'Tarea actualizada exitosamente',
            'task' => $task->fresh(),
        ]);
    }

    public function destroy(Task $task)
    {
        $this->authorize('delete', $task);
        
        $task->delete();

        return response()->json([
            'message' => 'Tarea eliminada exitosamente',
        ]);
    }

    public function toggleComplete(Task $task)
    {
        $this->authorize('update', $task);

        if ($task->completed) {
            $task->markAsIncomplete();
        } else {
            $task->markAsCompleted();
        }

        return response()->json([
            'message' => 'Tarea marcada como ' . ($task->completed ? 'completada' : 'pendiente'),
            'task' => $task->fresh(),
        ]);
    }
}
