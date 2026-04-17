import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    console.log("LOG SERVEUR - Nouveau message reçu :", body);

    return NextResponse.json({ 
      success: true, 
      message: "Message reçu par le serveur (Mode Démo)" 
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}