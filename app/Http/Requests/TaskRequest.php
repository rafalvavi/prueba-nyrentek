<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255|min:1',
            'description' => 'nullable|string|max:1000',
            'completed' => 'sometimes|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'El título de la tarea es obligatorio.',
            'title.max' => 'El título de la tarea no debe exceder 255 caracteres.',
            'title.min' => 'El título de la tarea debe tener al menos 1 carácter.',
            'description.max' => 'La descripción de la tarea no debe exceder 1000 caracteres.',
        ];
    }
}
