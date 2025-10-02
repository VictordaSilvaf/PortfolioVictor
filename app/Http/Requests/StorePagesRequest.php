<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePagesRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Exemplo: apenas usuários autenticados podem criar/editar páginas
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:pages,slug,'.$this->route('page'),
            'content' => 'required|array', // já que usamos JSON
            'published' => 'sometimes|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'O título da página é obrigatório.',
            'slug.required' => 'O slug da página é obrigatório.',
            'slug.unique' => 'Esse slug já está sendo usado por outra página.',
            'content.required' => 'O conteúdo da página não pode ficar vazio.',
            'content.array' => 'O conteúdo deve ser enviado em formato de array.',
        ];
    }
}
