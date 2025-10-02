<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePagesRequest;
use App\Http\Requests\UpdatePagesRequest;
use App\Models\Pages;

class PagesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Retorna todas as páginas
        $pages = Pages::orderBy('created_at', 'desc')->get();

        return view('pages.index', compact('pages'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('pages.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePagesRequest $request)
    {
        $page = Pages::create($request->validated());

        return redirect()->route('pages.edit', $page)->with('success', 'Página criada com sucesso!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Pages $page)
    {
        return view('pages.show', compact('page'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Pages $page)
    {
        return view('pages.edit', compact('page'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePagesRequest $request, Pages $page)
    {
        $page->update($request->validated());

        return redirect()->route('pages.edit', $page)->with('success', 'Página atualizada com sucesso!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pages $page)
    {
        $page->delete();

        return redirect()->route('pages.index')->with('success', 'Página removida com sucesso!');
    }
}
