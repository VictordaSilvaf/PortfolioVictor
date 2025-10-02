<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePagesRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Apenas usuários autenticados/admin podem atualizar páginas
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        // Pega o ID da página que está sendo editada
        $pageId = $this->route('page');

        return [
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:pages,slug,'.$pageId,
            'content' => 'required|array', // JSON como array
            'published' => 'sometimes|boolean',
        ];
    }

    /**
     * Mensagens personalizadas de validação
     */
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
