import os
import subprocess
import webbrowser
import time
import sys

def main():
    # Ruta absoluta al proyecto MatchPlay
    project_path = r"e:\Antigravity\motion-control\matchplay"
    
    if not os.path.exists(project_path):
        print(f"Error: No se encontró el proyecto en {project_path}")
        time.sleep(5)
        return

    os.chdir(project_path)
    
    print("Iniciando MatchPlay MVP...")
    
    # Iniciar el servidor Next.js en segundo plano
    # Usamos shell=True para comandos npm en Windows
    try:
        process = subprocess.Popen(["npm", "run", "dev"], shell=True)
        
        # Esperar a que el servidor esté listo
        print("Cargando entorno (5s)...")
        time.sleep(5)
        
        # Abrir el navegador por defecto
        webbrowser.open("http://localhost:3000")
        
        print("\n" + "="*40)
        print(" MATCHPLAY ESTÁ EN EJECUCIÓN")
        print(" Accedé en: http://localhost:3000")
        print("="*40)
        print("\nNo cierres esta ventana mientras uses la app.")
        
        process.wait()
    except Exception as e:
        print(f"Error al iniciar: {e}")
        time.sleep(10)

if __name__ == "__main__":
    main()
