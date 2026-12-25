using UnityEngine;
using TMPro;

// LES TROIS PISTES : un compte à rebours avant la sonnerie.
public class Chronometre : MonoBehaviour
{
    [SerializeField] private float secondes = 60f;
    [SerializeField] private TMP_Text texte;
    [SerializeField] private GameObject panneauPerdu;

    private float reste;
    private bool fini = false;

    void Start()
    {
        reste = secondes;
        if (panneauPerdu != null) panneauPerdu.SetActive(false);
    }

    void Update()
    {
        if (fini) return;

        reste -= Time.deltaTime;
        if (reste <= 0f)
        {
            reste = 0f;
            fini = true;
            if (panneauPerdu != null) panneauPerdu.SetActive(true);
            Time.timeScale = 0f;
        }
        texte.text = Mathf.CeilToInt(reste).ToString();
    }
}
