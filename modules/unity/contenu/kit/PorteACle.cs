using UnityEngine;

// LES TROIS PISTES : une porte qui demande une clé.
// La clé appelle PrendreCle() (par une ZoneInteraction ou un script), la porte appelle Essayer().
public class PorteACle : MonoBehaviour
{
    [SerializeField] private GameObject porte;

    private bool aLaCle = false;

    public void PrendreCle()
    {
        aLaCle = true;
        Debug.Log("Tu as la clé du local.");
    }

    public void Essayer()
    {
        if (aLaCle) porte.SetActive(false);
        else Debug.Log("C'est fermé : trouve la clé.");
    }
}
