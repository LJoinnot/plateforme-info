using UnityEngine;
using TMPro;

// LES TROIS PISTES : le chef d'orchestre. Il compte les points et annonce la victoire.
// À poser sur un seul objet vide « GameManager ». Les autres scripts l'appellent avec GameManager.Instance.
public class GameManager : MonoBehaviour
{
    public static GameManager Instance { get; private set; }

    [SerializeField] private int pointsPourGagner = 3;
    [SerializeField] private TMP_Text texteScore;
    [SerializeField] private GameObject panneauVictoire;

    private int points = 0;

    void Awake()
    {
        Instance = this;
        Time.timeScale = 1f; // si la partie d'avant s'est terminée en pause
    }

    void Start()
    {
        if (panneauVictoire != null) panneauVictoire.SetActive(false);
        Afficher();
    }

    public void AjouterPoints(int combien)
    {
        points += combien;
        Afficher();
        if (points >= pointsPourGagner) Gagner();
    }

    private void Gagner()
    {
        if (panneauVictoire != null) panneauVictoire.SetActive(true);
        Time.timeScale = 0f; // met le jeu en pause
    }

    private void Afficher()
    {
        if (texteScore != null) texteScore.text = $"Points : {points} / {pointsPourGagner}";
    }
}
