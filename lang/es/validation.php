<?php

return [
    'required' => 'El campo :attribute es obligatorio.',
    'string' => 'El campo :attribute debe ser una cadena de texto.',
    'max' => [
        'string' => 'El campo :attribute no debe exceder :max caracteres.',
    ],
    'min' => [
        'string' => 'El campo :attribute debe tener al menos :min caracteres.',
    ],
    'email' => 'El campo :attribute debe ser una dirección de correo válida.',
    'unique' => 'El :attribute ya está en uso.',
    'confirmed' => 'La confirmación del campo :attribute no coincide.',
    'boolean' => 'El campo :attribute debe ser verdadero o falso.',
    'nullable' => 'El campo :attribute puede estar vacío.',

    'attributes' => [
        'name' => 'nombre',
        'email' => 'correo electrónico',
        'password' => 'contraseña',
        'title' => 'título',
        'description' => 'descripción',
        'completed' => 'completado',
    ],
];
