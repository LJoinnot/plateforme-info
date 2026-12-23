using UnityEngine;
using TMPro;

// LES TROIS PISTES : un personnage dit plusieurs phrases, une par appui.
// Appelle Suivante() depuis une ZoneInteraction.
public class Dialogue : MonoBehaviour
{
    [SerializeField] private GameObject panneau;
    [SerializeField] private TMP_Text texte;
    [SerializeField, TextArea] private string[] phrases;

    private int numero = 0;

    void Start()
    {
        panneau.SetActive(false);
    }

    public void Suivante()
    {
        if (numero >= phrases.Length)
        {
            panneau.SetActive(false);
            numero = 0;
            return;
        }
        panneau.SetActive(true);
        texte.text = phrases[numero];
        numero++;
    }
}
