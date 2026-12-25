using UnityEngine;
using UnityEngine.SceneManagement;

// LES TROIS PISTES : passer du couloir à la cour, ou recommencer.
// Ajoute TOUTES tes scènes dans File > Build Profiles > Scene List.
// Appelle Aller() ou Recommencer() depuis un bouton ou une ZoneInteraction.
public class ChangerScene : MonoBehaviour
{
    [SerializeField] private string nomDeLaScene = "Cour";

    public void Aller()
    {
        SceneManager.LoadScene(nomDeLaScene);
    }

    public void Recommencer()
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
    }

    public void Quitter()
    {
        Application.Quit(); // ne fait rien dans l'éditeur, seulement dans le jeu exporté
    }
}
